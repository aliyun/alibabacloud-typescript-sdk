// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAuditLogRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * <props="china">The ID of the cluster. The cluster is of Enterprise Edition, Basic Edition, or Data Lakehouse Edition.
   * <props="intl">The ID of the Data Lakehouse Edition cluster.
   * > You can call the [DescribeDBClusters](https://help.aliyun.com/document_detail/454250.html) operation to query the IDs of all clusters in a specific region.
   * 
   * This parameter is required.
   * 
   * @example
   * amv-t4nj8619bz2w3****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The name of the database in which the target SQL statement is executed.
   * 
   * @example
   * adb_demo
   */
  DBName?: string;
  /**
   * @remarks
   * The end time of the query. Specify the time in the ISO 8601 standard in the yyyy-MM-ddTHH:mmZ format. The time must be in UTC.
   * > - The end time must be later than the start time.
   * > - The time span between the start time and the end time cannot exceed 24 hours.
   * 
   * @example
   * 2022-08-12T17:08Z
   */
  endTime?: string;
  /**
   * @remarks
   * The engine type. Valid values:
   * - XIHE: the audit logs of the default compute engine.
   * - AGENT_SERVERLESS: the audit logs of the serverless analytics feature.
   * 
   * If this parameter is not specified, the default value is XIHE.
   * 
   * @example
   * XIHE
   */
  engineType?: string;
  /**
   * @remarks
   * The IP address and port number of the client that executes the target SQL statement.
   * 
   * @example
   * 100.104.XX.XX:43908
   */
  hostAddress?: string;
  /**
   * @remarks
   * The sort field. The value is a JSON array that specifies the fields by which to sort the results. The results are sorted based on the order of the fields in the array. The JSON array contains the Field and Type parameters. Example: `[{"Field":"ExecutionStartTime","Type":"Desc"},{"Field":"ScanRows","Type":"Asc"}]`.
   * * Field: the name of the field by which to sort the results. Valid values:
   *     * **HostAddress**: the address of the client that connects to the database.
   *     * **UserName**: the username.
   *     * **ExecutionStartTime**: the start time when the target SQL statement is executed.
   *     * **QueryTime**: the execution duration of the target SQL statement.
   *     * **PeakMemoryUsage**: the peak memory usage when the target SQL statement is executed.
   *     * **ScanRows**: the number of scanned data rows for tasks with data sources.
   *     * **ScanSize**: the amount of scanned data.
   *     * **ScanTime**: the total time consumed to scan data.
   *     * **PlanningTime**: the time consumed to generate the execution plan.
   *     * **WallTime**: the cumulative CPU time of all operators in the query across all nodes.
   *     * **ProcessID**: the process ID.
   * 
   * * Type: the sort order. Valid values:
   *     * **Desc**: descending order.
   *     * **Asc**: ascending order.
   * 
   * @example
   * [{"Field":"ExecuteTime","Type":"Desc"},{"Field":"HostAddress","Type":"Asc"}]
   */
  order?: string;
  /**
   * @remarks
   * The sort order of the SQL statements by execution time. Valid values:
   * * **asc**: ascending order.
   * * **desc**: descending order.
   * 
   * @example
   * asc
   */
  orderType?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The page number. The value must be a positive integer that does not exceed the maximum value of the INTEGER data type. Default value: **1**.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Valid values:
   * - **10** (default)
   * - **30**
   * - **50**
   * - **100**
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The process ID of the SQL query, which is used to filter the audit logs of a specific process.
   * 
   * @example
   * 20210608175202172016166249034536****
   */
  processId?: string;
  /**
   * @remarks
   * Reserved parameter.
   * 
   * @example
   * None
   */
  proxyUser?: string;
  /**
   * @remarks
   * The keyword used to search the returned results. You can specify a string value as the keyword.
   * 
   * @example
   * adb
   */
  queryKeyword?: string;
  /**
   * @remarks
   * The region ID.
   * > You can call the [DescribeRegions](https://help.aliyun.com/document_detail/454314.html) operation to query the region ID of the cluster.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The type of the SQL statement. Valid values:
   * - **DELETE**
   * - **SELECT**
   * - **UPDATE**
   * - **INSERT INTO SELECT**
   * - **ALTER**
   * - **DROP**
   * - **CREATE**
   * 
   * > You can specify only one SQL statement type for each query. If this parameter is left empty, all types of SQL statements are queried by default.
   * 
   * @example
   * SELECT
   */
  sqlType?: string;
  /**
   * @remarks
   * The start time of the query. Specify the time in the ISO 8601 standard in the yyyy-MM-ddTHH:mmZ format. The time must be in UTC.
   * > You can query SQL audit logs only when the SQL audit feature is enabled. You can query only the SQL audit logs generated within the last 30 days. If you disable the SQL audit feature and then enable it again, you can query only the SQL audit logs generated after the feature is re-enabled.
   * 
   * @example
   * 2022-08-12T04:17Z
   */
  startTime?: string;
  /**
   * @remarks
   * Specifies whether the target SQL statement is successfully executed. Valid values:
   * * **true**: The execution is successful.
   * * **false**: The execution fails.
   * 
   * @example
   * true
   */
  succeed?: string;
  /**
   * @remarks
   * The username of the user who executes the target SQL statement.
   * 
   * @example
   * test
   */
  user?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      DBName: 'DBName',
      endTime: 'EndTime',
      engineType: 'EngineType',
      hostAddress: 'HostAddress',
      order: 'Order',
      orderType: 'OrderType',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      processId: 'ProcessId',
      proxyUser: 'ProxyUser',
      queryKeyword: 'QueryKeyword',
      regionId: 'RegionId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      sqlType: 'SqlType',
      startTime: 'StartTime',
      succeed: 'Succeed',
      user: 'User',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      DBName: 'string',
      endTime: 'string',
      engineType: 'string',
      hostAddress: 'string',
      order: 'string',
      orderType: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      pageNumber: 'number',
      pageSize: 'number',
      processId: 'string',
      proxyUser: 'string',
      queryKeyword: 'string',
      regionId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      sqlType: 'string',
      startTime: 'string',
      succeed: 'string',
      user: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

