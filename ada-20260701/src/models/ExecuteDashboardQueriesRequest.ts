// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExecuteDashboardQueriesRequest extends $dara.Model {
  /**
   * @remarks
   * Default value: false. If set to true, which is only allowed for the EDIT or OWNER role, the results are automatically pinned to the target version and the current FilterValues are confirmed after all queries in the batch succeed. If the target is a published version, the data for readers is updated immediately.
   * 
   * @example
   * false
   */
  autoPin?: boolean;
  /**
   * @remarks
   * The unique identifier of the target dashboard.
   * 
   * This parameter is required.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef
   */
  dashboardId?: string;
  /**
   * @remarks
   * The saved dashboard version number to which the queries to be executed belong. The value is a positive integer string.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  dashboardVersion?: string;
  /**
   * @remarks
   * The filter value mapping used for this execution. The value is a JSON object string where the keys are filterId values. The size cannot exceed 2 MiB. If this parameter is not provided, the saved filter values of the target version are used.
   * 
   * @example
   * {"region":"cn-hangzhou"}
   */
  filterValues?: string;
  /**
   * @remarks
   * The array of logical query IDs to execute. You can specify 1 to 50 unique IDs. If this parameter is omitted, all queries in the target version are executed.
   * 
   * @example
   * ["q_revenue_daily"]
   */
  queryIds?: string[];
  /**
   * @remarks
   * Specifies whether to reuse pinned, successful results that have identical inputs. Default value: false. If set to true and a reuse match is found, the corresponding item returns Status: "REUSED". Only pinned results are reused, and unpinned executions are not reused. Users with the READ role cannot reuse author results.
   * 
   * @example
   * false
   */
  reuseSucceededResults?: boolean;
  static names(): { [key: string]: string } {
    return {
      autoPin: 'AutoPin',
      dashboardId: 'DashboardId',
      dashboardVersion: 'DashboardVersion',
      filterValues: 'FilterValues',
      queryIds: 'QueryIds',
      reuseSucceededResults: 'ReuseSucceededResults',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoPin: 'boolean',
      dashboardId: 'string',
      dashboardVersion: 'string',
      filterValues: 'string',
      queryIds: { 'type': 'array', 'itemType': 'string' },
      reuseSucceededResults: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.queryIds)) {
      $dara.Model.validateArray(this.queryIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

