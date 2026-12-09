// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDiagnosisTasksRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * > You can call the [DescribeDBClusters](https://help.aliyun.com/document_detail/129857.html) operation to query the cluster ID of an AnalyticDB for MySQL Data Warehouse Edition cluster in your account.
   * 
   * This parameter is required.
   * 
   * @example
   * am-bp1r053byu48p****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The IP address from which the query is initiated.
   * 
   * @example
   * 192.168.XX.XX
   */
  host?: string;
  /**
   * @remarks
   * Sorts tasks in ascending or descending order based on a specified field. The parameter value must be a JSON string. Example: `[{"Field":"CreateTime", "Type":"desc"}]`
   * 
   * > * `Field`: the name of the field to sort by. Valid fields: `State`, `CreateTime`, `DBName`, `ProcessID`, `UpdateTime`, `JobName`, and `ProcessRows`.
   * > * `Type`: the sort order. Valid values: `Desc` (descending order) and `Asc` (ascending order). The value is case-insensitive.
   * 
   * @example
   * [{"Field":"StartTime", "Type": "desc" }]
   */
  order?: string;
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
   * The number of entries per page. Valid values:
   * - 30 (default).
   * - 50.
   * - 100.
   * 
   * @example
   * 30
   */
  pageSize?: number;
  /**
   * @remarks
   * The task ID.
   * > You can call the [DescribeProcessList](https://help.aliyun.com/document_detail/190092.html) operation to query the task ID of the target SQL query.
   * 
   * This parameter is required.
   * 
   * @example
   * 202011191048151921681492420315100****
   */
  processId?: string;
  /**
   * @remarks
   * The region ID.
   * > You can call the [DescribeRegions](https://help.aliyun.com/document_detail/143074.html) operation to query the region IDs supported by AnalyticDB for MySQL Data Warehouse Edition.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of a stage in the query that corresponds to the specified ProcessId.
   * 
   * This parameter is required.
   * 
   * @example
   * Stage[26]
   */
  stageId?: string;
  /**
   * @remarks
   * The status of the asynchronous import or export task to query. Valid values:
   * * **RUNNING**: The task is running.
   * * **FINISHED**: The task is successful.
   * * **FAILED**: The task failed.
   * 
   * @example
   * RUNNING
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      host: 'Host',
      order: 'Order',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      processId: 'ProcessId',
      regionId: 'RegionId',
      stageId: 'StageId',
      state: 'State',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      host: 'string',
      order: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      processId: 'string',
      regionId: 'string',
      stageId: 'string',
      state: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

