// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAuditLogRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the Data Warehouse Edition cluster.
   * > You can call the [DescribeDBClusters](https://help.aliyun.com/document_detail/129857.html) operation to view the IDs of all Data Warehouse Edition clusters in the target region.
   * 
   * This parameter is required.
   * 
   * @example
   * am-t4nj8619bz2w3****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The name of the database where the SQL statement is executed.
   * 
   * @example
   * adb_demo
   */
  DBName?: string;
  /**
   * @remarks
   * The end time of the query. The time is in UTC and follows the yyyy-MM-ddTHH:mmZ format.
   * 
   * > - The end time must be later than the start time.
   * > - The interval between the start time and the end time cannot exceed 24 hours.
   * 
   * @example
   * 2022-01-23T22:18Z
   */
  endTime?: string;
  /**
   * @remarks
   * The IP address and port number of the client that executed the target SQL statement.
   * 
   * @example
   * 100.104.XX.XX:43908
   */
  hostAddress?: string;
  /**
   * @remarks
   * The sorting criteria based on specified fields. The value is a JSON array that defines a composite sort order based on the sequence of the input array. It contains the Field and Type fields.
   * - Field: the name of the field to sort by. Valid values:
   *     - HostAddress: the address of the client connected to the database.
   *     - Succeed: whether the target SQL statement was executed successfully.
   *     - TotalTime: the total execution duration of the target SQL statement.
   *     - DBName: the name of the database where the target SQL statement is executed.
   *     - SQLType: the SQL statement type.
   *     - User: the username of the user who executed the target SQL statement.
   *     - ExecuteTime: the start time of the target SQL statement execution.
   * - Type: the sort order. Valid values:
   *     - Desc: descending order.
   *     - Asc: ascending order.
   * 
   * @example
   * [{"Field":"ExecuteTime","Type":"Desc"},{"Field":"HostAddress","Type":"Asc"}]
   */
  order?: string;
  /**
   * @remarks
   * The sort order of SQL statements by execution time. Valid values:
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
   * The page number. The value must be a positive integer that does not exceed the maximum value of the Integer data type. Default value: **1**.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Valid values:
   * - **10**
   * - **30**
   * - **50**
   * - **100**
   * > If you do not specify this parameter, the default value is 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The process ID of the SQL query, used to filter audit logs for a specified process.
   * 
   * @example
   * 20210608175202172016166249034536****
   */
  processId?: string;
  /**
   * @remarks
   * The keyword used to query SQL statements that contain the specified keyword.
   * 
   * @example
   * adb
   */
  queryKeyword?: string;
  /**
   * @remarks
   * The region ID.
   * > You can call the [DescribeRegions](https://help.aliyun.com/document_detail/143074.html) operation to query the regions and zones supported by AnalyticDB for MySQL, including region IDs.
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
   * The SQL statement type. Valid values:
   * - **DELETE**
   * - **SELECT**
   * - **UPDATE**
   * - **INSERT_INTO_SELECT**
   * - **ALTER**
   * - **DROP**
   * - **CREATE**
   * 
   * 
   * > Only one type can be specified per query. If this parameter is left empty, all types are queried by default.
   * 
   * @example
   * SELECT
   */
  sqlType?: string;
  /**
   * @remarks
   * The start time of the query. The time is in UTC and follows the yyyy-MM-ddTHH:mmZ format.
   * > SQL audit logs can be queried only when SQL audit is enabled, and only logs within the last 30 days are supported. If SQL audit is disabled and then re-enabled, only the logs generated after it is re-enabled can be queried.
   * 
   * @example
   * 2022-01-23T02:18Z
   */
  startTime?: string;
  /**
   * @remarks
   * Specifies whether the target SQL statement was executed successfully. Valid values:
   * * **true**: The execution was successful.
   * * **false**: The execution failed.
   * 
   * @example
   * true
   */
  succeed?: string;
  /**
   * @remarks
   * The username of the user who executed the target SQL statement.
   * 
   * @example
   * test_user
   */
  user?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      DBName: 'DBName',
      endTime: 'EndTime',
      hostAddress: 'HostAddress',
      order: 'Order',
      orderType: 'OrderType',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      processId: 'ProcessId',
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
      hostAddress: 'string',
      order: 'string',
      orderType: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      pageNumber: 'number',
      pageSize: 'number',
      processId: 'string',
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

