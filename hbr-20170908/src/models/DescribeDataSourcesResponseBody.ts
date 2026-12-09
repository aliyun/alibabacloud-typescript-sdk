// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDataSourcesResponseBodyDataSources extends $dara.Model {
  /**
   * @remarks
   * The ID of the client group used to access the data source.
   * 
   * @example
   * cl-0003jyv******fsku5m
   */
  clusterId?: string;
  /**
   * @remarks
   * The connection information of the data source, which describes how to access the data source.
   * 
   * @example
   * {
   *     "dataServerAddresses": [
   *         {
   *             "host": "123.123.123.123",
   *             "port": "8080"
   *         }
   *     ],
   *     "sharePath": "/share",
   *     "mountOptions": "vers=3",
   *     "fileSystemType": "nfs"
   * }
   */
  connectionInfo?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 1770257653
   */
  createdTime?: number;
  /**
   * @remarks
   * The ID of the data source.
   * 
   * @example
   * ds-000******2nqeo
   */
  dataSourceId?: string;
  /**
   * @remarks
   * The name of the data source.
   * 
   * @example
   * COMMON_NAS
   */
  dataSourceName?: string;
  /**
   * @remarks
   * The type of the data source.
   * 
   * @example
   * COMMON_NAS
   */
  dataSourceType?: string;
  /**
   * @remarks
   * The filter that specifies the files to exclude. This parameter is used only for data source analysis in the archiving feature. Do not use it in other scenarios.
   * 
   * @example
   * [
   *       "/home/alice/log"
   * ]
   */
  exclude?: string;
  /**
   * @remarks
   * The filter that specifies the files to include. This parameter is used only for data source analysis in the archiving feature. Do not use it in other scenarios.
   * 
   * @example
   * [
   *       "/home/alice",
   *       "/home/bob"
   * ]
   */
  include?: string;
  /**
   * @remarks
   * Indicates whether the index is available. This parameter is used only for data source analysis in the archiving feature. Do not use it in other scenarios.
   * 
   * @example
   * true
   */
  indexAvailable?: boolean;
  /**
   * @remarks
   * The index level. Valid values:
   * 
   * - OFF: No index is created.
   * - META: Metadata index.
   * - ALL: Full-text index. **[Deprecated]**
   * 
   * @example
   * META
   */
  indexLevel?: string;
  /**
   * @remarks
   * The index update time. This parameter is used only for data source analysis in the archiving feature. Do not use it in other scenarios.
   * 
   * @example
   * 1745454604
   */
  indexUpdateTime?: boolean;
  /**
   * @remarks
   * Indicates whether an index is being created. This parameter is used only for data source analysis in the archiving feature. Do not use it in other scenarios.
   * 
   * @example
   * false
   */
  indexing?: boolean;
  /**
   * @remarks
   * The data source analysis options. This parameter is used only for data source analysis in the archiving feature. Do not use it in other scenarios.
   * 
   * @example
   * {}
   */
  options?: string;
  /**
   * @remarks
   * The list of paths for data source analysis. This parameter is used only for data source analysis in the archiving feature. Do not use it in other scenarios.
   */
  paths?: string[];
  /**
   * @remarks
   * The ID of the analysis plan. This parameter is used only for data source analysis in the archiving feature. Do not use it in other scenarios.
   * 
   * @example
   * plan-123***7890
   */
  planId?: string;
  /**
   * @remarks
   * The execution cycle. This parameter is used only for data source analysis in the archiving feature. Do not use it in other scenarios. Format: I{startTime}{interval}. This indicates that a task is executed every {interval} starting from {startTime}. startTime: the start time, which is a UNIX timestamp in seconds. interval: an ISO 8601 time interval. For example, PT1H indicates an interval of one hour, and P1D indicates an interval of one day.
   * 
   * @example
   * I|1729493847|P1D
   */
  schedule?: string;
  /**
   * @remarks
   * The throttling limit. This parameter is used only for data source analysis in the archiving feature. Do not use it in other scenarios.
   * 
   * @example
   * 6:21:10240
   */
  speedLimit?: string;
  /**
   * @remarks
   * The update time.
   * 
   * @example
   * 1745454604
   */
  updatedTime?: number;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      connectionInfo: 'ConnectionInfo',
      createdTime: 'CreatedTime',
      dataSourceId: 'DataSourceId',
      dataSourceName: 'DataSourceName',
      dataSourceType: 'DataSourceType',
      exclude: 'Exclude',
      include: 'Include',
      indexAvailable: 'IndexAvailable',
      indexLevel: 'IndexLevel',
      indexUpdateTime: 'IndexUpdateTime',
      indexing: 'Indexing',
      options: 'Options',
      paths: 'Paths',
      planId: 'PlanId',
      schedule: 'Schedule',
      speedLimit: 'SpeedLimit',
      updatedTime: 'UpdatedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      connectionInfo: 'string',
      createdTime: 'number',
      dataSourceId: 'string',
      dataSourceName: 'string',
      dataSourceType: 'string',
      exclude: 'string',
      include: 'string',
      indexAvailable: 'boolean',
      indexLevel: 'string',
      indexUpdateTime: 'boolean',
      indexing: 'boolean',
      options: 'string',
      paths: { 'type': 'array', 'itemType': 'string' },
      planId: 'string',
      schedule: 'string',
      speedLimit: 'string',
      updatedTime: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.paths)) {
      $dara.Model.validateArray(this.paths);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDataSourcesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code. A value of 200 indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The list of data sources.
   */
  dataSources?: DescribeDataSourcesResponseBodyDataSources[];
  /**
   * @remarks
   * The message returned. If the request is successful, "successful" is returned. If an error occurs, the corresponding error message is returned.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Minimum value: 1. Maximum value: 99. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 36A5CD24-****-****-****-5F30C3F1753F
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * 
   * - true: The request is successful.
   * - false: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of data sources.
   * 
   * @example
   * 20
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      dataSources: 'DataSources',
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
      dataSources: { 'type': 'array', 'itemType': DescribeDataSourcesResponseBodyDataSources },
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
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

