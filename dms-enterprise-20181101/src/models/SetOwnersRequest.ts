// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetOwnersRequest extends $dara.Model {
  /**
   * @remarks
   * The user IDs of the owners. Separate multiple user IDs with commas (,). You can call the [GetUser](https://help.aliyun.com/document_detail/147098.html) or [ListUsers](https://help.aliyun.com/document_detail/141938.html) operation to obtain the value of UserId.
   * > The parameter name for the user ID is UserId.
   * 
   * This parameter is required.
   * 
   * @example
   * 51****
   */
  ownerIds?: string;
  /**
   * @remarks
   * The owner type. Valid values:
   * - INSTANCE: the owner of an instance.
   * - DATABASE: the owner of a physical database.
   * - LOGIC_DATABASE: the owner of a logical database.
   * - TABLE: the owner of a physical table.
   * - LOGIC_TABLE: the owner of a logical table.
   * 
   * This parameter is required.
   * 
   * @example
   * INSTANCE
   */
  ownerType?: string;
  /**
   * @remarks
   * The resource ID. The resource ID varies based on the owner type. The mappings between owner types and resource IDs are as follows:
   * - INSTANCE: the InstanceId of the instance. You can call the [ListInstances](https://help.aliyun.com/document_detail/141936.html) operation to obtain the value of this parameter.
   * - DATABASE: the DatabaseId of the physical database. You can call the [ListDatabases](https://help.aliyun.com/document_detail/141873.html) operation to obtain the value of this parameter.
   * - LOGIC_DATABASE: the DatabaseId of the logical database. You can call the [ListLogicDatabases](https://help.aliyun.com/document_detail/141874.html) operation to obtain the value of this parameter.
   * - TABLE: the TableId of the physical table. You can call the [ListTables](https://help.aliyun.com/document_detail/141878.html) operation to obtain the value of this parameter.
   * - LOGIC_TABLE: the TableId of the logical table. You can call the [ListLogicTables](https://help.aliyun.com/document_detail/141875.html) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 174****
   */
  resourceId?: string;
  /**
   * @remarks
   * The tenant ID.
   * > Move the pointer over the profile picture in the upper-right corner of the page to view the tenant ID. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      ownerIds: 'OwnerIds',
      ownerType: 'OwnerType',
      resourceId: 'ResourceId',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ownerIds: 'string',
      ownerType: 'string',
      resourceId: 'string',
      tid: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

