type PrimitiveType = 'string' | 'number' | 'boolean' | 'null' | 'undefined';
type ArrayType = {
    type: 'array';
    itemType: TypeDefinition;
};
type ObjectType = {
    type: 'object';
    properties: Record<string, TypeDefinition>;
};
type OptionalType = {
    type: 'optional';
    valueType: TypeDefinition;
};
type EnumType = {
    type: 'enum';
    values: (string | number)[];
};
type UnionType = {
    type: 'union';
    types: TypeDefinition[];
};
type CustomValidator = {
    type: 'custom';
    validate: (value: any) => boolean;
    message?: string;
};
type RangeType = {
    type: 'range';
    min?: number;
    max?: number;
    exclusive?: boolean;
};
type PatternType = {
    type: 'pattern';
    pattern: RegExp;
    message?: string;
};
type LengthType = {
    type: 'length';
    min?: number;
    max?: number;
};
export type TypeDefinition = PrimitiveType | ArrayType | ObjectType | OptionalType | EnumType | UnionType | CustomValidator | RangeType | PatternType | LengthType;
interface ValidationResult {
    valid: boolean;
    errors: ValidationError[];
}
interface ValidationError {
    path: string;
    message: string;
    value: any;
    expected: string;
}
declare function validateType(value: any, typeDef: TypeDefinition, path?: string): ValidationResult;
export { validateType };
