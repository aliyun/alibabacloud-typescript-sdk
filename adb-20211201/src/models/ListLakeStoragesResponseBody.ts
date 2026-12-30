// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListLakeStoragesResponseBodyItemsPermissions extends $dara.Model {
  /**
   * @remarks
   * The account ID.
   * 
   * @example
   * 1234567890123456
   */
  account?: string;
  /**
   * @remarks
   * The read permission.
   * 
   * @example
   * true
   */
  read?: boolean;
  /**
   * @remarks
   * The account type.
   * 
   * @example
   * CUSTOMER
   */
  type?: string;
  /**
   * @remarks
   * The write permission.
   * 
   * @example
   * false
   */
  write?: boolean;
  static names(): { [key: string]: string } {
    return {
      account: 'Account',
      read: 'Read',
      type: 'Type',
      write: 'Write',
    };
  }

  static types(): { [key: string]: any } {
    return {
      account: 'string',
      read: 'boolean',
      type: 'string',
      write: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListLakeStoragesResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The creation time. The time is displayed in UTC in the ISO 8601 format (yyyy-MM-ddTHH:mm:ssZ).
   * 
   * @example
   * 2021-04-01T09:50:18Z
   */
  createTime?: string;
  /**
   * @remarks
   * The creator UID.
   * 
   * @example
   * 123456
   */
  creatorUid?: string;
  /**
   * @remarks
   * The ADB instance ID.
   * 
   * @example
   * amv-*******
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The lake storage description.
   * 
   * @example
   * Create a role to run ROS StackGroups.
   */
  description?: string;
  /**
   * @remarks
   * The size of the data file.
   * 
   * @example
   * 651
   */
  fileSize?: string;
  /**
   * @remarks
   * The unique identifier of the lake storage.
   * 
   * @example
   * adb-lake-cn-shanghai-11aa11a111
   */
  lakeStorageId?: string;
  /**
   * @remarks
   * The operator UID.
   * 
   * @example
   * 123456
   */
  operatorUid?: string;
  /**
   * @remarks
   * The owner UID.
   * 
   * @example
   * 123456
   */
  ownerUid?: string;
  /**
   * @remarks
   * The lake storage permissions.
   * 
   * @example
   * [{"Account":"1234567890123456","Read":true,"Write":true}]
   */
  permissions?: ListLakeStoragesResponseBodyItemsPermissions[];
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The number of databases and tables.
   * 
   * @example
   * 30
   */
  tableCount?: number;
  /**
   * @remarks
   * The total number of data rows.
   * 
   * @example
   * 30
   */
  totalRows?: number;
  /**
   * @remarks
   * The total storage capacity.
   * 
   * @example
   * 111333
   */
  totalStorage?: string;
  /**
   * @remarks
   * The update time. The time is displayed in UTC in the ISO 8601 format (yyyy-MM-ddTHH:mm:ssZ).
   * 
   * @example
   * 2024-03-15T02:24:32
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      creatorUid: 'CreatorUid',
      DBClusterId: 'DBClusterId',
      description: 'Description',
      fileSize: 'FileSize',
      lakeStorageId: 'LakeStorageId',
      operatorUid: 'OperatorUid',
      ownerUid: 'OwnerUid',
      permissions: 'Permissions',
      regionId: 'RegionId',
      tableCount: 'TableCount',
      totalRows: 'TotalRows',
      totalStorage: 'TotalStorage',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      creatorUid: 'string',
      DBClusterId: 'string',
      description: 'string',
      fileSize: 'string',
      lakeStorageId: 'string',
      operatorUid: 'string',
      ownerUid: 'string',
      permissions: { 'type': 'array', 'itemType': ListLakeStoragesResponseBodyItemsPermissions },
      regionId: 'string',
      tableCount: 'number',
      totalRows: 'number',
      totalStorage: 'string',
      updateTime: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.permissions)) {
      $dara.Model.validateArray(this.permissions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListLakeStoragesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The API status code or POP error code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The HTTP status code returned by the request. A status code of 200 indicates that the request was successful.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The array of returned example directories.
   * 
   * @example
   * [{"Description":"Sample lake storage"}]
   */
  items?: ListLakeStoragesResponseBodyItems[];
  /**
   * @remarks
   * The additional information about the call result. Valid values:
   * - **Ok**: The request was successful.                                
   * - Specific error code: An exception occurred during the request.
   * 
   * @example
   * Success
   */
  message?: string;
  /**
   * @remarks
   * The pagination token used when the total number of results exceeds MaxResults.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 30
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * ****-964D-****-9D31-****
   */
  requestId?: string;
  /**
   * @remarks
   * The precheck result. Valid values:
   * 
   * - **success**: The check passed.
   * - **false**: The check failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 30
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      httpStatusCode: 'HttpStatusCode',
      items: 'Items',
      message: 'Message',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      httpStatusCode: 'number',
      items: { 'type': 'array', 'itemType': ListLakeStoragesResponseBodyItems },
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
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

