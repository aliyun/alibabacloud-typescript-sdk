// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDataSourcesResponseBodyPagingInfoDataSourcesDataSource extends $dara.Model {
  /**
   * @remarks
   * The detailed connection configuration of the data source, including the endpoint, access identity, and environment context. The environment type (envType) is a member property of this object. Valid values:
   * - Dev: development environment.
   * - Prod: production environment.
   * 
   * Data sources of different types have different property specifications in different configuration patterns (ConnectionPropertiesMode). For more information, see [ConnectionProperties](https://help.aliyun.com/document_detail/2852465.html).
   * 
   * @example
   * {
   *   "envType": "Dev",
   *   "regionId": "cn-beijing",
   *   "instanceId": "hgprecn-cn-x0r3oun4k001",
   *   "database": "testdb",
   *   "securityProtocol": "authTypeNone",
   *   "authType": "Executor"
   * }
   */
  connectionProperties?: any;
  /**
   * @remarks
   * The category in which the data source is added. Different types have different subtypes, which correspond to different parameter constraints. Examples:
   * - InstanceMode: instance mode.
   * - UrlMode: connection string mode.
   * 
   * @example
   * InstanceMode
   */
  connectionPropertiesMode?: string;
  /**
   * @remarks
   * The time when the data source was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1648711113000
   */
  createTime?: number;
  /**
   * @remarks
   * The ID of the user who created the data source.
   * 
   * @example
   * 1624387842781448
   */
  createUser?: string;
  /**
   * @remarks
   * The description of the data source.
   * 
   * @example
   * test
   */
  description?: string;
  /**
   * @remarks
   * The ID of the data source, which is the unique identifier of the data source.
   * 
   * @example
   * 16035
   */
  id?: number;
  /**
   * @remarks
   * The time when the data source was last modified. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1648711113000
   */
  modifyTime?: number;
  /**
   * @remarks
   * The ID of the user who last modified the data source.
   * 
   * @example
   * 1624387842781448
   */
  modifyUser?: string;
  /**
   * @remarks
   * The unique business key of the data source. For example, the format for Hologres is `${tenantOwnerId}:${regionId}:${type}:${instanceId}:${database}`.
   * 
   * @example
   * 1107550004253538:cn-beijing:holo:hgprecn-cn-x0r3oun4k001:testdb
   */
  qualifiedName?: string;
  static names(): { [key: string]: string } {
    return {
      connectionProperties: 'ConnectionProperties',
      connectionPropertiesMode: 'ConnectionPropertiesMode',
      createTime: 'CreateTime',
      createUser: 'CreateUser',
      description: 'Description',
      id: 'Id',
      modifyTime: 'ModifyTime',
      modifyUser: 'ModifyUser',
      qualifiedName: 'QualifiedName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectionProperties: 'any',
      connectionPropertiesMode: 'string',
      createTime: 'number',
      createUser: 'string',
      description: 'string',
      id: 'number',
      modifyTime: 'number',
      modifyUser: 'string',
      qualifiedName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDataSourcesResponseBodyPagingInfoDataSources extends $dara.Model {
  /**
   * @remarks
   * The data sources in each environment under the data source group. When you call the API operation to query details, update, or delete a data source, use the `Id` of the entry in the corresponding environment.
   */
  dataSource?: ListDataSourcesResponseBodyPagingInfoDataSourcesDataSource[];
  /**
   * @remarks
   * The name of the data source.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The type of the data source.
   * 
   * @example
   * hologres
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      dataSource: 'DataSource',
      name: 'Name',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSource: { 'type': 'array', 'itemType': ListDataSourcesResponseBodyPagingInfoDataSourcesDataSource },
      name: 'string',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.dataSource)) {
      $dara.Model.validateArray(this.dataSource);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDataSourcesResponseBodyPagingInfo extends $dara.Model {
  /**
   * @remarks
   * The data sources. Each element is a data source group that contains the information about the data source in the development environment (if available) and the production environment.
   */
  dataSources?: ListDataSourcesResponseBodyPagingInfoDataSources[];
  /**
   * @remarks
   * The page number.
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
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 131
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      dataSources: 'DataSources',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSources: { 'type': 'array', 'itemType': ListDataSourcesResponseBodyPagingInfoDataSources },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.dataSources)) {
      $dara.Model.validateArray(this.dataSources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDataSourcesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination information.
   */
  pagingInfo?: ListDataSourcesResponseBodyPagingInfo;
  /**
   * @remarks
   * The request ID. You can use the ID to locate logs and troubleshoot issues.
   * 
   * @example
   * 7BE1433F-6D55-5D86-9344-CA6F7DD19B13
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      pagingInfo: 'PagingInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pagingInfo: ListDataSourcesResponseBodyPagingInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(this.pagingInfo && typeof (this.pagingInfo as any).validate === 'function') {
      (this.pagingInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

