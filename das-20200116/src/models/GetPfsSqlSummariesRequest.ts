// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPfsSqlSummariesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to sort the results in ascending order. Default value: **false**.
   * 
   * - **true**: yes
   * - **false**: no
   * 
   * @example
   * false
   */
  asc?: boolean;
  /**
   * @remarks
   * The end time of the query. The time is a UNIX timestamp in milliseconds.
   * > The end time must be later than the start time. You can query data for a maximum of seven days within the last month.
   * 
   * @example
   * 1679297005999
   */
  endTime?: number;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * rm-uf61swc4cru0b****
   */
  instanceId?: string;
  /**
   * @remarks
   * The keywords in the SQL text. Separate multiple keywords with spaces.
   * 
   * @example
   * select update
   */
  keywords?: string;
  /**
   * @remarks
   * The node ID.
   * 
   * > For an ApsaraDB RDS for MySQL Cluster Edition instance or a PolarDB for MySQL cluster, you must specify the node ID.
   * 
   * @example
   * r-****-db-0
   */
  nodeId?: string;
  /**
   * @remarks
   * The field by which to sort the results. Default value: **count**.
   * 
   * - **count**: the number of executions.
   * 
   * - **avgLatency**: the average execution time.
   * 
   * - **rowsExamined**: the total number of scanned rows.
   * 
   * - **rowsExaminedAvg**: the average number of scanned rows.
   * 
   * - **rowsSentAvg**: the average number of returned rows.
   * 
   * @example
   * count
   */
  orderBy?: string;
  /**
   * @remarks
   * The page number for the paging query. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNo?: number;
  /**
   * @remarks
   * The maximum number of records per page for the paging query. Default value: 10. Maximum value: 100.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The SQL ID.
   * 
   * > If you specify an SQL ID, the operation queries the full request data for the specified SQL ID. If you leave this parameter empty, the operation queries the full request data for the entire database instance.
   * 
   * @example
   * 651b56fe9418d48edb8fdf0980ec****
   */
  sqlId?: string;
  /**
   * @remarks
   * The start time of the query. The time is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1675833788056
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      asc: 'Asc',
      endTime: 'EndTime',
      instanceId: 'InstanceId',
      keywords: 'Keywords',
      nodeId: 'NodeId',
      orderBy: 'OrderBy',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      sqlId: 'SqlId',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      asc: 'boolean',
      endTime: 'number',
      instanceId: 'string',
      keywords: 'string',
      nodeId: 'string',
      orderBy: 'string',
      pageNo: 'number',
      pageSize: 'number',
      sqlId: 'string',
      startTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

