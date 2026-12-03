// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationInvisibleInvisibleConditionCondition extends $dara.Model {
  conditionName?: string;
  conditionOption?: string;
  static names(): { [key: string]: string } {
    return {
      conditionName: 'ConditionName',
      conditionOption: 'ConditionOption',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conditionName: 'string',
      conditionOption: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationInvisibleInvisibleCondition extends $dara.Model {
  condition?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationInvisibleInvisibleConditionCondition[];
  static names(): { [key: string]: string } {
    return {
      condition: 'Condition',
    };
  }

  static types(): { [key: string]: any } {
    return {
      condition: { 'type': 'array', 'itemType': DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationInvisibleInvisibleConditionCondition },
    };
  }

  validate() {
    if(Array.isArray(this.condition)) {
      $dara.Model.validateArray(this.condition);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationInvisibleInvisible extends $dara.Model {
  condition?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationInvisibleInvisibleCondition;
  static names(): { [key: string]: string } {
    return {
      condition: 'Condition',
    };
  }

  static types(): { [key: string]: any } {
    return {
      condition: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationInvisibleInvisibleCondition,
    };
  }

  validate() {
    if(this.condition && typeof (this.condition as any).validate === 'function') {
      (this.condition as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationInvisible extends $dara.Model {
  invisible?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationInvisibleInvisible[];
  static names(): { [key: string]: string } {
    return {
      invisible: 'Invisible',
    };
  }

  static types(): { [key: string]: any } {
    return {
      invisible: { 'type': 'array', 'itemType': DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationInvisibleInvisible },
    };
  }

  validate() {
    if(Array.isArray(this.invisible)) {
      $dara.Model.validateArray(this.invisible);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationKeyOption extends $dara.Model {
  option?: string[];
  static names(): { [key: string]: string } {
    return {
      option: 'Option',
    };
  }

  static types(): { [key: string]: any } {
    return {
      option: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.option)) {
      $dara.Model.validateArray(this.option);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationKey extends $dara.Model {
  name?: string;
  option?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationKeyOption;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      option: 'Option',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      option: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationKeyOption,
    };
  }

  validate() {
    if(this.option && typeof (this.option as any).validate === 'function') {
      (this.option as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationOverrideOverrideConditionCondition extends $dara.Model {
  conditionName?: string;
  conditionOption?: string;
  static names(): { [key: string]: string } {
    return {
      conditionName: 'ConditionName',
      conditionOption: 'ConditionOption',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conditionName: 'string',
      conditionOption: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationOverrideOverrideCondition extends $dara.Model {
  condition?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationOverrideOverrideConditionCondition[];
  static names(): { [key: string]: string } {
    return {
      condition: 'Condition',
    };
  }

  static types(): { [key: string]: any } {
    return {
      condition: { 'type': 'array', 'itemType': DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationOverrideOverrideConditionCondition },
    };
  }

  validate() {
    if(Array.isArray(this.condition)) {
      $dara.Model.validateArray(this.condition);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationOverrideOverrideOption extends $dara.Model {
  option?: string[];
  static names(): { [key: string]: string } {
    return {
      option: 'Option',
    };
  }

  static types(): { [key: string]: any } {
    return {
      option: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.option)) {
      $dara.Model.validateArray(this.option);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationOverrideOverride extends $dara.Model {
  condition?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationOverrideOverrideCondition;
  option?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationOverrideOverrideOption;
  static names(): { [key: string]: string } {
    return {
      condition: 'Condition',
      option: 'Option',
    };
  }

  static types(): { [key: string]: any } {
    return {
      condition: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationOverrideOverrideCondition,
      option: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationOverrideOverrideOption,
    };
  }

  validate() {
    if(this.condition && typeof (this.condition as any).validate === 'function') {
      (this.condition as any).validate();
    }
    if(this.option && typeof (this.option as any).validate === 'function') {
      (this.option as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationOverride extends $dara.Model {
  override?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationOverrideOverride[];
  static names(): { [key: string]: string } {
    return {
      override: 'Override',
    };
  }

  static types(): { [key: string]: any } {
    return {
      override: { 'type': 'array', 'itemType': DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationOverrideOverride },
    };
  }

  validate() {
    if(Array.isArray(this.override)) {
      $dara.Model.validateArray(this.override);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationRelationRelationRelationShipRelationShipValue extends $dara.Model {
  value?: string[];
  static names(): { [key: string]: string } {
    return {
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      value: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.value)) {
      $dara.Model.validateArray(this.value);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationRelationRelationRelationShipRelationShip extends $dara.Model {
  key?: string;
  value?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationRelationRelationRelationShipRelationShipValue;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationRelationRelationRelationShipRelationShipValue,
    };
  }

  validate() {
    if(this.value && typeof (this.value as any).validate === 'function') {
      (this.value as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationRelationRelationRelationShip extends $dara.Model {
  relationShip?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationRelationRelationRelationShipRelationShip[];
  static names(): { [key: string]: string } {
    return {
      relationShip: 'RelationShip',
    };
  }

  static types(): { [key: string]: any } {
    return {
      relationShip: { 'type': 'array', 'itemType': DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationRelationRelationRelationShipRelationShip },
    };
  }

  validate() {
    if(Array.isArray(this.relationShip)) {
      $dara.Model.validateArray(this.relationShip);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationRelationRelation extends $dara.Model {
  relationName?: string;
  relationShip?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationRelationRelationRelationShip;
  static names(): { [key: string]: string } {
    return {
      relationName: 'RelationName',
      relationShip: 'RelationShip',
    };
  }

  static types(): { [key: string]: any } {
    return {
      relationName: 'string',
      relationShip: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationRelationRelationRelationShip,
    };
  }

  validate() {
    if(this.relationShip && typeof (this.relationShip as any).validate === 'function') {
      (this.relationShip as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationRelation extends $dara.Model {
  relation?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationRelationRelation[];
  static names(): { [key: string]: string } {
    return {
      relation: 'Relation',
    };
  }

  static types(): { [key: string]: any } {
    return {
      relation: { 'type': 'array', 'itemType': DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationRelationRelation },
    };
  }

  validate() {
    if(Array.isArray(this.relation)) {
      $dara.Model.validateArray(this.relation);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationValueDefinitionDefinitionParameterParameter extends $dara.Model {
  parameterName?: string;
  value?: number;
  static names(): { [key: string]: string } {
    return {
      parameterName: 'ParameterName',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      parameterName: 'string',
      value: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationValueDefinitionDefinitionParameter extends $dara.Model {
  parameter?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationValueDefinitionDefinitionParameterParameter[];
  static names(): { [key: string]: string } {
    return {
      parameter: 'Parameter',
    };
  }

  static types(): { [key: string]: any } {
    return {
      parameter: { 'type': 'array', 'itemType': DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationValueDefinitionDefinitionParameterParameter },
    };
  }

  validate() {
    if(Array.isArray(this.parameter)) {
      $dara.Model.validateArray(this.parameter);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationValueDefinitionDefinition extends $dara.Model {
  optionName?: string;
  parameter?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationValueDefinitionDefinitionParameter;
  static names(): { [key: string]: string } {
    return {
      optionName: 'OptionName',
      parameter: 'Parameter',
    };
  }

  static types(): { [key: string]: any } {
    return {
      optionName: 'string',
      parameter: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationValueDefinitionDefinitionParameter,
    };
  }

  validate() {
    if(this.parameter && typeof (this.parameter as any).validate === 'function') {
      (this.parameter as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationValueDefinition extends $dara.Model {
  definition?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationValueDefinitionDefinition[];
  static names(): { [key: string]: string } {
    return {
      definition: 'Definition',
    };
  }

  static types(): { [key: string]: any } {
    return {
      definition: { 'type': 'array', 'itemType': DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationValueDefinitionDefinition },
    };
  }

  validate() {
    if(Array.isArray(this.definition)) {
      $dara.Model.validateArray(this.definition);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationValueOption extends $dara.Model {
  option?: string[];
  static names(): { [key: string]: string } {
    return {
      option: 'Option',
    };
  }

  static types(): { [key: string]: any } {
    return {
      option: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.option)) {
      $dara.Model.validateArray(this.option);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationValue extends $dara.Model {
  definition?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationValueDefinition;
  name?: string;
  option?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationValueOption;
  static names(): { [key: string]: string } {
    return {
      definition: 'Definition',
      name: 'Name',
      option: 'Option',
    };
  }

  static types(): { [key: string]: any } {
    return {
      definition: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationValueDefinition,
      name: 'string',
      option: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationValueOption,
    };
  }

  validate() {
    if(this.definition && typeof (this.definition as any).validate === 'function') {
      (this.definition as any).validate();
    }
    if(this.option && typeof (this.option as any).validate === 'function') {
      (this.option as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecificationSpecification extends $dara.Model {
  invisible?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationInvisible;
  key?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationKey;
  name?: string;
  override?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationOverride;
  relation?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationRelation;
  value?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationValue;
  static names(): { [key: string]: string } {
    return {
      invisible: 'Invisible',
      key: 'Key',
      name: 'Name',
      override: 'Override',
      relation: 'Relation',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      invisible: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationInvisible,
      key: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationKey,
      name: 'string',
      override: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationOverride,
      relation: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationRelation,
      value: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecificationValue,
    };
  }

  validate() {
    if(this.invisible && typeof (this.invisible as any).validate === 'function') {
      (this.invisible as any).validate();
    }
    if(this.key && typeof (this.key as any).validate === 'function') {
      (this.key as any).validate();
    }
    if(this.override && typeof (this.override as any).validate === 'function') {
      (this.override as any).validate();
    }
    if(this.relation && typeof (this.relation as any).validate === 'function') {
      (this.relation as any).validate();
    }
    if(this.value && typeof (this.value as any).validate === 'function') {
      (this.value as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecificationsSpecification extends $dara.Model {
  specification?: DescribeSpecificationsResponseBodySpecificationsSpecificationSpecification[];
  static names(): { [key: string]: string } {
    return {
      specification: 'Specification',
    };
  }

  static types(): { [key: string]: any } {
    return {
      specification: { 'type': 'array', 'itemType': DescribeSpecificationsResponseBodySpecificationsSpecificationSpecification },
    };
  }

  validate() {
    if(Array.isArray(this.specification)) {
      $dara.Model.validateArray(this.specification);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBodySpecifications extends $dara.Model {
  specification?: DescribeSpecificationsResponseBodySpecificationsSpecification;
  static names(): { [key: string]: string } {
    return {
      specification: 'Specification',
    };
  }

  static types(): { [key: string]: any } {
    return {
      specification: DescribeSpecificationsResponseBodySpecificationsSpecification,
    };
  }

  validate() {
    if(this.specification && typeof (this.specification as any).validate === 'function') {
      (this.specification as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSpecificationsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * BC7C825C-5F65-4B56-BEF6-98C56C7C****
   */
  requestId?: string;
  /**
   * @remarks
   * The collection of available specification configurations.
   */
  specifications?: DescribeSpecificationsResponseBodySpecifications;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      specifications: 'Specifications',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      specifications: DescribeSpecificationsResponseBodySpecifications,
    };
  }

  validate() {
    if(this.specifications && typeof (this.specifications as any).validate === 'function') {
      (this.specifications as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

