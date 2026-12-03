const e = [];
for (let t = 0; t < 256; ++t) e.push((t + 256).toString(16).slice(1));
let t;
const s = new Uint8Array(16);
var i,
  n,
  a,
  r,
  o = {
    randomUUID:
      "undefined" != typeof crypto &&
      crypto.randomUUID &&
      crypto.randomUUID.bind(crypto),
  };
function c(i, n, a) {
  if (o.randomUUID && !i) return o.randomUUID();
  const r =
    (i = i || {}).random ??
    i.rng?.() ??
    (function () {
      if (!t) {
        if ("undefined" == typeof crypto || !crypto.getRandomValues)
          throw new Error(
            "crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported",
          );
        t = crypto.getRandomValues.bind(crypto);
      }
      return t(s);
    })();
  if (r.length < 16) throw new Error("Random bytes length must be >= 16");
  return (
    (r[6] = (15 & r[6]) | 64),
    (r[8] = (63 & r[8]) | 128),
    (function (t, s = 0) {
      return (
        e[t[s + 0]] +
        e[t[s + 1]] +
        e[t[s + 2]] +
        e[t[s + 3]] +
        "-" +
        e[t[s + 4]] +
        e[t[s + 5]] +
        "-" +
        e[t[s + 6]] +
        e[t[s + 7]] +
        "-" +
        e[t[s + 8]] +
        e[t[s + 9]] +
        "-" +
        e[t[s + 10]] +
        e[t[s + 11]] +
        e[t[s + 12]] +
        e[t[s + 13]] +
        e[t[s + 14]] +
        e[t[s + 15]]
      ).toLowerCase();
    })(r)
  );
}
class u {
  events = new Map();
  inputReportEvents = new Map();
  subscribe(e, t) {
    if ("function" != typeof t) throw new Error("Handler must be a function");
    (this.events.has(e) || this.events.set(e, new Set()),
      this.events.get(e).add(t));
  }
  publish(e, t) {
    const s = this.events.get(e);
    s &&
      s.forEach((s) => {
        try {
          s(t);
        } catch (t) {
          console.error(`Error in event handler for ${e}:`, t);
        }
      });
  }
  unsubscribe(e, t) {
    const s = this.events.get(e);
    s && (s.delete(t), 0 === s.size && this.events.delete(e));
  }
  clear() {
    this.events.clear();
  }
  subscribeInputReportEvent(e, t) {
    if ("function" != typeof t) throw new Error("Handler must be a function");
    this.inputReportEvents.has(e) || this.inputReportEvents.set(e, t);
  }
  publishInputReportEvent(e, t) {
    const s = this.inputReportEvents.get(e);
    s && s(t);
  }
  unsubscribeInputReportEvent(e) {
    if (!this.inputReportEvents.has(e))
      throw new Error(`No subscription for event '${e}'.`);
    this.inputReportEvents.delete(e);
  }
}
class h extends u {
  device;
  MAX_RETRIES = 3;
  responseQueue = [];
  waitingResolvers = [];
  static Events = { INPUT_REPORT: "inputReport", ERROR: "error" };
  constructor(e) {
    (super(),
      (this.device = e),
      (this.responseQueue = []),
      (this.waitingResolvers = []),
      this.device.addEventListener("inputreport", this.handleInputReport));
  }
  reset() {
    for (this.responseQueue = []; this.waitingResolvers.length > 0;) {
      const e = this.waitingResolvers.shift();
      e && e(null);
    }
    this.device &&
      (this.device.removeEventListener("inputreport", this.handleInputReport),
      this.device.addEventListener("inputreport", this.handleInputReport));
  }
  handleInputReport = (e) => {
    const t = e;
    if (
      (this.publish(h.Events.INPUT_REPORT, {
        data: t.data,
        reportId: t.reportId,
        time: Date.now(),
      }),
      this.waitingResolvers.length > 0)
    ) {
      this.waitingResolvers.shift()(t.data);
    } else this.responseQueue.push({ data: t.data, time: Date.now() });
  };
  async sendReport(e) {
    return this.device.sendReport(0, e);
  }
  async sendData(e) {
    Array.isArray(e)
      ? await Promise.all(e.map((e) => this.sendReport(e)))
      : await this.sendReport(e);
  }
  waitForResponse(e, t) {
    return new Promise((s) => {
      (this.loadedResponseQueue(t),
        this.responseQueue.length > 0
          ? s(this.responseQueue.shift().data)
          : (this.waitingResolvers.push(s),
            setTimeout(() => {
              const e = this.waitingResolvers.indexOf(s);
              -1 !== e && (this.waitingResolvers.splice(e, 1), s(null));
            }, e)));
    });
  }
  loadedResponseQueue(e) {
    let t = this.responseQueue.length;
    for (; t && (t--, this.responseQueue[0].time < e);)
      this.responseQueue.shift();
  }
  async waitForResponses(e, t = 1, s = 1e3) {
    const i = Date.now(),
      n = [],
      a = Array(t)
        .fill(0)
        .map(async () => {
          const t = Math.max(0, s - (Date.now() - i));
          return await this.waitForResponse(t, e);
        }),
      r = await Promise.allSettled(a);
    n.push(
      ...r.map((e) => (e.status, "fulfilled" === e.status ? e.value : null)),
    );
    return n.filter((e) => null !== e);
  }
  async tryOnce(e, t, s, i) {
    if (Array.isArray(e)) {
      const t = [],
        n = Date.now(),
        a = await Promise.all(
          e.map(async (e) => {
            ((this.responseQueue = []), await this.sendReport(e));
            const t = Date.now() - n,
              a = Math.max(0, i - t),
              r = await this.waitForResponses(s, 1, a);
            return (r.length, r.length > 0 ? r[0] : null);
          }),
        );
      t.push(...a.filter((e) => null !== e));
      return (Date.now() - n > i && (t.length, e.length), t);
    }
    await this.sendData(e);
    return await this.waitForResponses(s, t, i);
  }
  async attemptSend(e, t, s, i, n = 0) {
    try {
      const a = await this.tryOnce(e, t, i, s);
      if (0 === a.length && n < this.MAX_RETRIES - 1) {
        return await this.attemptSend(e, t, s, i, n + 1);
      }
      return (a.length, a);
    } catch (a) {
      if (n === this.MAX_RETRIES - 1)
        throw new Error(
          `发送/接收数据失败，已重试 ${this.MAX_RETRIES} 次: ${a.message}`,
        );
      return await this.attemptSend(e, t, s, i, n + 1);
    }
  }
  async sendAndWait(e, t = {}) {
    ((this.responseQueue = []), (this.waitingResolvers = []));
    const { expectedResponses: s = 1, timeout: i = 1e3, sendTime: n } = t,
      a = await this.attemptSend(e, s, n, i);
    return 1 === s ? a[0] || null : a;
  }
}
(!(function (e) {
  ((e[(e.INPUT_REPORT_STATUS_ACTIVE = 1)] = "INPUT_REPORT_STATUS_ACTIVE"),
    (e[(e.INPUT_REPORT_STATUS_INACTIVE = 3)] = "INPUT_REPORT_STATUS_INACTIVE"));
})(i || (i = {})),
  (function (e) {
    ((e.CONNECT_STATUS_ACTIVE = "ACTIVE"),
      (e.CONNECT_STATUS_WAITING = "WAITING"),
      (e.CONNECT_STATUS_INACTIVE = "INACTIVE"));
  })(n || (n = {})),
  (function (e) {
    ((e.GETDEVICEINFO = "GETDEVICEINFO"),
      (e.INPUTREPORT = "INPUTREPORT"),
      (e.USBCHANGE = "usbChange"));
  })(a || (a = {})),
  (function (e) {
    ((e.DEBUG = "调试"),
      (e.INFO = "信息"),
      (e.WARN = "警告"),
      (e.ERROR = "错误"));
  })(r || (r = {})));
const {
    CONNECT_STATUS_ACTIVE: d,
    CONNECT_STATUS_WAITING: p,
    CONNECT_STATUS_INACTIVE: l,
  } = n,
  g = "hid" in navigator && "object" == typeof navigator.hid;
class v extends u {
  static instance;
  static Events = {
    DEVICE_STATUS: "deviceStatus",
    DEVICE_INFO: "deviceInfo",
    INPUT_REPORT: "inputReport",
    ERROR: "error",
  };
  requestDeviceStatus = l;
  hidDevices = {};
  device = null;
  usage;
  usagePage;
  configs;
  inputReportManager = null;
  isReconnecting = !1;
  constructor({ configs: e, usage: t, usagePage: s }) {
    (super(), (this.usage = t), (this.usagePage = s), (this.configs = e));
  }
  static getInstance({ configs: e, usage: t, usagePage: s }) {
    return (
      this.instance ||
        (this.instance = new v({ configs: e, usage: t, usagePage: s })),
      this.instance
    );
  }
  async devices() {
    let e = await this.getDevices();
    if (0 === e.length) {
      try {
        await this.requestDevice();
      } catch (e) {
        return (console.log("e: ", e), []);
      }
      e = await this.getDevices();
    }
    return e.map(this.tagDevice);
  }
  async requestDevice() {
    if (!g) return new Error("WebHID is not supported in this browser.");
    this.updateDeviceStatus(p);
    try {
      const e = await navigator.hid.requestDevice({ filters: this.configs });
      if (0 === e.length) return (this.updateDeviceStatus(l), null);
      e.forEach(this.tagDevice);
      const [t] = e;
      return ((this.device = t), this.updateDeviceStatus(d), t);
    } catch (e) {
      return (this.updateDeviceStatus(l), e);
    }
  }
  async getDevices() {
    try {
      return this.filterHIDDevices(await navigator.hid.getDevices());
    } catch (e) {
      return e;
    }
  }
  async initAndConnectDevice(e) {
    if (!e) return null;
    const t = this.hidDevices[e];
    if (!t?.data) return null;
    this.device = t.data;
    return (await this.open()) ? t : null;
  }
  async open() {
    if (!this.device) return new Error("当前没有设备");
    try {
      return (
        this.device.opened || (await this.device.open()),
        (this.inputReportManager = new h(this.device)),
        this.setupInputReportListener(),
        !0
      );
    } catch (e) {
      return (console.log("e: ", e), !1);
    }
  }
  async sendData(e, t = {}) {
    if (!this.inputReportManager) throw new Error("InputReportManager未初始化");
    return this.inputReportManager.sendAndWait(e, t);
  }
  async sendReportAndWaitResponse(e, t, s = 1e3) {
    return this.sendData(e, { timeout: s, sendTime: t });
  }
  async sendMultipleReportsAndWaitResponse(e, t, s = 1e3) {
    return this.sendData(e, { timeout: s, sendTime: t });
  }
  async sendReportAndWaitMultipleResponses(e, t, s, i = 1e3) {
    return this.sendData(e, { expectedResponses: t, timeout: i, sendTime: s });
  }
  reconnection = async (e, t) => {
    if (this.isReconnecting) console.warn("Reconnection already in progress");
    else
      try {
        ((this.isReconnecting = !0),
          await this.closeDevice(),
          await new Promise((e) => {
            setTimeout(e, 100);
          }),
          (e.id = t));
        const s = {
          data: e,
          id: t,
          usage: this.usage,
          usagePage: this.usagePage,
          vendorId: e.vendorId ?? -1,
          productId: e.productId ?? -1,
          productName: e.productName ?? "",
          collections: e.collections,
        };
        return (
          (this.hidDevices[t] = s),
          (this.device = e),
          this.device.opened
            ? void console.warn("Device already opened, skipping open")
            : (await this.device.open(),
              (this.inputReportManager = new h(this.device)),
              this.setupInputReportListener(),
              console.log("Reconnection successful"),
              !0)
        );
      } catch (e) {
        console.error("Reconnection failed:", e);
      } finally {
        this.isReconnecting = !1;
      }
  };
  async closeDevice() {
    if (this.device)
      try {
        (this.inputReportManager &&
          (this.inputReportManager.clear(), (this.inputReportManager = null)),
          await this.device.close());
      } catch (e) {
        console.error("Failed to close device:", e);
      }
  }
  on(e, t) {
    this.subscribe(e, t);
  }
  off(e, t) {
    this.unsubscribe(e, t);
  }
  tagDevice = (e) => {
    const t = e?.id || c();
    e.id = t;
    const { vendorId: s, productId: i, productName: n } = e,
      a = {
        data: e,
        id: t,
        usage: this.usage,
        usagePage: this.usagePage,
        vendorId: s ?? -1,
        productId: i ?? -1,
        productName: n ?? "",
        collections: e.collections,
      };
    return ((this.hidDevices[t] = a), a);
  };
  filterHIDDevices = (e) =>
    e.filter((e) =>
      e.collections?.some(
        (e) => e.usage === this.usage && e.usagePage === this.usagePage,
      ),
    );
  updateDeviceStatus(e = this.requestDeviceStatus) {
    ((this.requestDeviceStatus = e),
      this.publish(v.Events.DEVICE_STATUS, { status: e }),
      this.publish(v.Events.DEVICE_INFO, {
        status: e,
        device: this.device,
        deviceList: Object.values(this.hidDevices),
      }));
  }
  setupInputReportListener() {
    this.inputReportManager &&
      (this.inputReportManager.subscribe(h.Events.INPUT_REPORT, (e) => {
        this.publish(v.Events.INPUT_REPORT, e);
      }),
      this.inputReportManager.subscribe(h.Events.ERROR, (e) => {
        this.publish(v.Events.ERROR, e);
      }));
  }
}
class R {
  static listeners = new Map();
  static shouldMonitor = !1;
  static hasMonitored = !1;
  static isUpgrading = !1;
  static isUpgradingFail = !1;
  static isUpgradingAfterBoot = !1;
  static usage = 0;
  static uagePage = 0;
  static reconnection = null;
  static id = "";
  static device = null;
  static onConnect = async ({ device: e }) => {
    const t = e?.collections.find(
      (e) => e.usage === this.usage && e.usagePage === this.uagePage,
    );
    let s = !1;
    (console.log("targetCollection", t),
      t &&
        ((this.device = e),
        (s = await this.reconnection(this.device, this.id))),
      this.shouldMonitor && !this.isUpgrading
        ? t
          ? this.notifyListeners("connect", {
              device: e,
              type: "connect",
              reconnect: s,
            })
          : this.notifyListeners("connect", { device: e, type: "connect" })
        : t
          ? (this.notifyListeners("connect", {
              device: e,
              type: "isUpgrading_connect",
              reconnect: s,
              updateFail: this.isUpgradingAfterBoot,
            }),
            (this.isUpgradingAfterBoot = !1))
          : this.notifyListeners("connect", { device: e, type: "connect" }));
  };
  static onDisconnect = ({ device: e }) => {
    const t = e.data?.collections.find(
      (e) => e.usage === this.usage && e.usagePage === this.uagePage,
    );
    this.shouldMonitor && !this.isUpgrading
      ? this.notifyListeners("disconnect", { device: e, type: "disconnect" })
      : t
        ? this.notifyListeners("disconnect", {
            device: e,
            type: "isUpgrading_disconnect",
            updateFail: this.isUpgradingAfterBoot,
          })
        : this.notifyListeners("disconnect", { device: e, type: "disconnect" });
  };
  static startMonitoring() {
    ((this.shouldMonitor = !0),
      !this.hasMonitored &&
        navigator.hid &&
        (navigator.hid.addEventListener("connect", this.onConnect),
        navigator.hid.addEventListener("disconnect", this.onDisconnect),
        (this.hasMonitored = !0)));
  }
  static stopMonitoring() {
    this.shouldMonitor = !1;
  }
  static setUpgrading(e) {
    this.isUpgrading = e;
  }
  static setUpgradingFail(e) {
    this.isUpgradingFail = e;
  }
  static setUpgradingAfterBoot(e) {
    this.isUpgradingAfterBoot = e;
  }
  static reset() {
    ((this.shouldMonitor = !1),
      (this.hasMonitored = !1),
      (this.isUpgrading = !1),
      this.listeners.clear());
  }
  static subscribe(e, t) {
    (this.listeners.has(e) || this.listeners.set(e, []),
      this.listeners.get(e).push(t));
  }
  static unsubscribe(e, t) {
    if (!this.listeners.has(e)) return;
    const s = this.listeners.get(e),
      i = s.indexOf(t);
    -1 !== i && s.splice(i, 1);
  }
  static notifyListeners(e, t) {
    this.listeners.has(e) && this.listeners.get(e).forEach((e) => e(t));
  }
  static bindToDeviceBase(e) {
    ((this.usage = e.usage),
      (this.uagePage = e.uagePage),
      (this.reconnection = e.reconnection.bind(e)),
      (this.id = e.id),
      this.subscribe("connect", (t) => {
        e.emit("usbChange", t);
      }),
      this.subscribe("disconnect", (t) => {
        e.emit("usbChange", t);
      }));
  }
}
const E = {
  [r.DEBUG]: "#6c757d",
  [r.INFO]: "#0d6efd",
  [r.WARN]: "#ffc107",
  [r.ERROR]: "#dc3545",
  TIMESTAMP: "#17a2b8",
  RESET: "",
};
export {
  i as DEVICE,
  a as EVENT,
  E as LogColor,
  r as LogLevel,
  n as REQUESTDEVICESTATUS,
  R as UsbDetect,
  v as default,
};
