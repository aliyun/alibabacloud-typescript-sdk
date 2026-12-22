// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateEnumDimTableRequestCommandEnumValues extends $dara.Model {
  /**
   * @remarks
   * Required. The non-empty business meaning of the current enumeration value, such as "Paid". Fill this in separately from the description of the dimension itself.
   * 
   * This parameter is required.
   * 
   * @example
   * Value A
   */
  description?: string;
  /**
   * @remarks
   * Required. A non-empty and unique string for the enumeration value, such as "1". When updating the description of an existing value, retain the original Value.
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

export class UpdateEnumDimTableRequestCommand extends $dara.Model {
  /**
   * @remarks
   * Optional. The business meaning. If omitted, the current description is retained. You can pass an empty string to clear it. Maximum length: 1,000 characters.
   * 
   * @example
   * c21c3ac0a update
   */
  description?: string;
  /**
   * @remarks
   * Optional. The new Chinese name. If you only modify the Chinese name, you must still retain other required parameters. Maximum length: 128 characters.
   * 
   * @example
   * 更新c21c3ac0ae
   */
  displayName?: string;
  /**
   * @remarks
   * Optional. If omitted, the original values are retained. If passed, it must be non-empty and contain all values to be retained. Values not listed will be removed. Each item contains Value and Description, for example, [{"Value":"1","Description":"Valid"}].
   */
  enumValues?: UpdateEnumDimTableRequestCommandEnumValues[];
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      displayName: 'DisplayName',
      enumValues: 'EnumValues',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      displayName: 'string',
      enumValues: { 'type': 'array', 'itemType': UpdateEnumDimTableRequestCommandEnumValues },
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

export class UpdateEnumDimTableRequest extends $dara.Model {
  /**
   * @remarks
   * Required. Pass this parameter as a JSON object. Specify at least one field to be modified. Fields that are not passed retain their original values. Example: {"EnumValues":[{"Value":"1","Description":"Valid"},{"Value":"0","Description":"Invalid"}]}. Replace the IDs, names, and expressions in the example with actual values.
   * 
   * This parameter is required.
   */
  command?: UpdateEnumDimTableRequestCommand;
  /**
   * @remarks
   * Required. The ModelId of the enumeration dimension table. You can obtain this value from the DIM row in the response of CreateDimTable or ListLogicalTables. This parameter is only applicable to ENUM_DIM.
   * 
   * This parameter is required.
   * 
   * @example
   * 223501
   */
  modelId?: number;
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
   * The operator user ID.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Required. The positive integer ID of the target project. In basic mode, operations are performed in the production environment. In standard mode, operations are performed in the development environment. You do not need to pass the Env parameter.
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
      modelId: 'ModelId',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      command: UpdateEnumDimTableRequestCommand,
      modelId: 'number',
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

