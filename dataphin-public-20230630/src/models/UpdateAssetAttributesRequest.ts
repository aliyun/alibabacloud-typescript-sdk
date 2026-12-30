// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAssetAttributesRequestUpdateCommandAssetAttributeUpdateListAttributeList extends $dara.Model {
  /**
   * @remarks
   * The attribute code. The code is case-sensitive. You can query common attributes by calling GetAssetTypeAttributeCodes. The codes for the asset visibility scope options, user IDs, and user group IDs are shelve_view_scope_type, shelve_view_scope_user_ids, and shelve_view_scope_user_groups. The codes for the data profiling report visibility scope are profiling_report_view_scope_type, profiling_report_view_scope_user_ids, and profiling_report_view_scope_user_groups. The attribute code must match the AttributeCode returned by GetAssetTypeAttributeCodes.
   * 
   * This parameter is required.
   * 
   * @example
   * data_level
   */
  attributeCode?: string;
  /**
   * @remarks
   * The list of attribute values. Pass values for common attributes according to the original rules. Pass only one value for scope options. Both assets and reports support ALL_USERS_CAN_VIEW (visible to all users) and PART_USERS_CAN_VIEW (visible to some users). Only assets support PART_USERS_CAN_NOT_VIEW (invisible to some users). Only reports support ALL_USERS_CAN_NOT_VIEW (invisible to all users). The list for each group is replaced as a whole. Omitting the user or user group list is equivalent to passing an empty array [], which clears the corresponding list. For the partial users option, you must specify at least one user or user group, with a maximum of 500 items in total for each group. The all users option does not allow a non-empty list. For single-value attributes, pass one element. For multi-value attributes, you can pass multiple elements. Pass an empty array [] to clear the attribute value.
   * 
   * This parameter is required.
   */
  values?: string[];
  static names(): { [key: string]: string } {
    return {
      attributeCode: 'AttributeCode',
      values: 'Values',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributeCode: 'string',
      values: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.values)) {
      $dara.Model.validateArray(this.values);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateAssetAttributesRequestUpdateCommandAssetAttributeUpdateList extends $dara.Model {
  /**
   * @remarks
   * The list of attributes to update. The same attribute code cannot be repeated. Asset and profiling report attributes are configured separately. When you modify one group, you must pass the scope options for that group. The unmodified group retains its original values.
   * 
   * This parameter is required.
   */
  attributeList?: UpdateAssetAttributesRequestUpdateCommandAssetAttributeUpdateListAttributeList[];
  /**
   * @remarks
   * The globally unique identifier (GUID) of the asset. You can obtain the GUID by calling operations such as ListCatalogAssets and GetTableColumnByTableGuids.
   * 
   * This parameter is required.
   * 
   * @example
   * odps.project_a.table_orders
   */
  guid?: string;
  static names(): { [key: string]: string } {
    return {
      attributeList: 'AttributeList',
      guid: 'Guid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributeList: { 'type': 'array', 'itemType': UpdateAssetAttributesRequestUpdateCommandAssetAttributeUpdateListAttributeList },
      guid: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.attributeList)) {
      $dara.Model.validateArray(this.attributeList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateAssetAttributesRequestUpdateCommand extends $dara.Model {
  /**
   * @remarks
   * The list of asset attributes to update. You can update up to 50 assets at a time.
   * 
   * This parameter is required.
   */
  assetAttributeUpdateList?: UpdateAssetAttributesRequestUpdateCommandAssetAttributeUpdateList[];
  static names(): { [key: string]: string } {
    return {
      assetAttributeUpdateList: 'AssetAttributeUpdateList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetAttributeUpdateList: { 'type': 'array', 'itemType': UpdateAssetAttributesRequestUpdateCommandAssetAttributeUpdateList },
    };
  }

  validate() {
    if(Array.isArray(this.assetAttributeUpdateList)) {
      $dara.Model.validateArray(this.assetAttributeUpdateList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateAssetAttributesRequest extends $dara.Model {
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
   * The ID of the user who performs the operation.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * The update command.
   * 
   * This parameter is required.
   */
  updateCommand?: UpdateAssetAttributesRequestUpdateCommand;
  static names(): { [key: string]: string } {
    return {
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      updateCommand: 'UpdateCommand',
    };
  }

  static types(): { [key: string]: any } {
    return {
      opTenantId: 'number',
      opUserId: 'string',
      updateCommand: UpdateAssetAttributesRequestUpdateCommand,
    };
  }

  validate() {
    if(this.updateCommand && typeof (this.updateCommand as any).validate === 'function') {
      (this.updateCommand as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

