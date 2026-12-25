// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class AddAuthorityTemplateItemsRequestItems extends $dara.Model {
  /**
   * @remarks
   * The ID of the database. Databases are classified into physical databases and logical databases:
   * 
   * - Physical database ID: You can call the [ListDatabases](https://help.aliyun.com/document_detail/141873.html) or [SearchDatabase](https://help.aliyun.com/document_detail/141876.html) operation to obtain the value of this parameter.
   * 
   * - Logical database ID: You can call the [ListLogicDatabases](https://help.aliyun.com/document_detail/141874.html) or [SearchDatabase](https://help.aliyun.com/document_detail/141876.html) operation to obtain the value of this parameter.
   * 
   * > This parameter is required when the ResourceType parameter is set to META_DB, LOGIC_DB, META_TABLE, or LOGIC_TABLE.
   * 
   * @example
   * 2478****
   */
  dbId?: number;
  /**
   * @remarks
   * The instance ID. You can invoke the [ListInstances](https://help.aliyun.com/document_detail/141936.html) or [GetInstance](https://help.aliyun.com/document_detail/141567.html) operation to obtain the value of this parameter.
   * 
   * > This parameter is required when the ResourceType parameter is set to INSTANCE.
   * 
   * @example
   * 237****
   */
  instanceId?: number;
  /**
   * @remarks
   * The list of permission types.
   */
  permissionTypes?: string[];
  /**
   * @remarks
   * The type of the resource. Valid values:
   * 
   * - **INSTANCE**: instance.
   * 
   * - **LOGIC_DB**: logical database.
   * 
   * - **META_DB**: physical database.
   * 
   * - **LOGIC_TABLE**: logical table.
   * 
   * - **LOGIC_TABLE**: physical table.
   * 
   * This parameter is required.
   * 
   * @example
   * INSTANCE
   */
  resourceType?: string;
  /**
   * @remarks
   * The name of the table. You can call the [ListTables](https://help.aliyun.com/document_detail/141878.html) operation to obtain the value of this parameter.
   * 
   * > This parameter is required when the ResourceType parameter is set to META_TABLE or LOGIC_TABLE.
   * 
   * @example
   * test_table
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      dbId: 'DbId',
      instanceId: 'InstanceId',
      permissionTypes: 'PermissionTypes',
      resourceType: 'ResourceType',
      tableName: 'TableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbId: 'number',
      instanceId: 'number',
      permissionTypes: { 'type': 'array', 'itemType': 'string' },
      resourceType: 'string',
      tableName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.permissionTypes)) {
      $dara.Model.validateArray(this.permissionTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AddAuthorityTemplateItemsRequest extends $dara.Model {
  /**
   * @remarks
   * The list of resources to be added to the permission template.
   * 
   * This parameter is required.
   */
  items?: AddAuthorityTemplateItemsRequestItems[];
  /**
   * @remarks
   * The ID of the permission template. You can call the [CreateAuthorityTemplate](https://help.aliyun.com/document_detail/600705.html) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 15***
   */
  templateId?: number;
  /**
   * @remarks
   * The ID of the tenant.
   * > To view the tenant ID, move the pointer over the profile picture in the upper-right corner of the console. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      items: 'Items',
      templateId: 'TemplateId',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      items: { 'type': 'array', 'itemType': AddAuthorityTemplateItemsRequestItems },
      templateId: 'number',
      tid: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

