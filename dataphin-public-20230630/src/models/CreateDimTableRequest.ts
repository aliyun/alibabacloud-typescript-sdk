// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDimTableRequestCommandEnumValues extends $dara.Model {
  /**
   * @remarks
   * Required. The non-empty business meaning of the current enumeration value, such as "Paid". Enter this separately from the description of the dimension itself.
   * 
   * This parameter is required.
   * 
   * @example
   * Value A
   */
  description?: string;
  /**
   * @remarks
   * Required. A non-empty and unique string for the enumeration value, such as "1". Retain the original Value when updating the description of an existing value.
   * 
   * This parameter is required.
   * 
   * @example
   * A
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateDimTableRequestCommand extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of an online common, enumeration, or virtual business object in the current business unit. Do not pass a dimension table ID or a hierarchical business object.
   * 
   * This parameter is required.
   * 
   * @example
   * 223387
   */
  bizObjectId?: number;
  /**
   * @remarks
   * Optional. The business meaning.
   * 
   * @example
   * c21c3ac0an
   */
  description?: string;
  /**
   * @remarks
   * Required. A non-empty Chinese name used for display in the product interface and search by name.
   * 
   * This parameter is required.
   * 
   * @example
   * 联调c21c3ac0an
   */
  displayName?: string;
  /**
   * @remarks
   * Required and non-empty for enumeration dimensions. Omit this parameter for common and virtual dimensions. Do not pass a non-empty list. Each item contains Value and Description. Example: [{"Value":"1","Description":"Valid"}].
   */
  enumValues?: CreateDimTableRequestCommandEnumValues[];
  /**
   * @remarks
   * Required. The complete English name. Use the table naming conventions of the destination project, include the required prefixes, and avoid duplicating existing table names.
   * 
   * This parameter is required.
   * 
   * @example
   * dim_c21c3ac0an
   */
  name?: string;
  /**
   * @remarks
   * Required for common dimensions. Valid values: DAY, HOUR, and MINUTE. The actual valid values depend on the project settings. Enumeration and virtual dimensions only use DAY. We recommend that you omit this parameter for enumeration and virtual dimensions. Default value: DAY.
   * 
   * @example
   * DAY
   */
  periodType?: string;
  static names(): { [key: string]: string } {
    return {
      bizObjectId: 'BizObjectId',
      description: 'Description',
      displayName: 'DisplayName',
      enumValues: 'EnumValues',
      name: 'Name',
      periodType: 'PeriodType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizObjectId: 'number',
      description: 'string',
      displayName: 'string',
      enumValues: { 'type': 'array', 'itemType': CreateDimTableRequestCommandEnumValues },
      name: 'string',
      periodType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.enumValues)) {
      $dara.Model.validateArray(this.enumValues);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateDimTableRequest extends $dara.Model {
  /**
   * @remarks
   * Required. Pass as a JSON object. Example: {"BizObjectId":101,"Name":"dim_customer","DisplayName":"Customer Dimension","PeriodType":"DAY"}. Replace the IDs, names, and expressions in the example with actual values.
   * 
   * This parameter is required.
   */
  command?: CreateDimTableRequestCommand;
  /**
   * @remarks
   * The tenant ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 30001011
   */
  opTenantId?: number;
  /**
   * @remarks
   * The operator ID.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Required. The positive integer ID of the destination project. Basic mode operates on the production environment, and standard mode operates on the development environment. You do not need to specify Env.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      command: 'Command',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      command: CreateDimTableRequestCommand,
      opTenantId: 'number',
      opUserId: 'string',
      projectId: 'number',
    };
  }

  validate() {
    if(this.command && typeof (this.command as any).validate === 'function') {
      (this.command as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

