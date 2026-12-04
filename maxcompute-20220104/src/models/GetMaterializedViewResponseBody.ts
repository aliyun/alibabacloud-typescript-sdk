// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMaterializedViewResponseBodyDataRefreshHistory extends $dara.Model {
  /**
   * @remarks
   * The end time of the refresh, represented as a Unix timestamp in seconds.
   * 
   * @example
   * 1795132800
   */
  endTime?: number;
  /**
   * @remarks
   * The instance ID of the refresh job.
   * 
   * @example
   * 20261120000000000g1a2b3c4
   */
  instId?: string;
  /**
   * @remarks
   * The start time of the refresh, represented as a Unix timestamp in seconds.
   * 
   * @example
   * 1795132800
   */
  startTime?: number;
  /**
   * @remarks
   * The execution status of the refresh job.
   * 
   * @example
   * Success
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'endTime',
      instId: 'instId',
      startTime: 'startTime',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'number',
      instId: 'string',
      startTime: 'number',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMaterializedViewResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The creation time of the materialized view, represented as a Unix timestamp in milliseconds.
   * 
   * @example
   * 1795132800000
   */
  createTime?: number;
  /**
   * @remarks
   * Indicates whether automatic refresh is enabled.
   */
  enableAutoRefresh?: boolean;
  /**
   * @remarks
   * The recommendation identifier corresponding to the materialized view.
   * 
   * @example
   * a7b1d9e0f43c25a8
   */
  id?: string;
  /**
   * @remarks
   * Indicates whether the materialized view is a partitioned table.
   */
  isPartitioned?: boolean;
  /**
   * @remarks
   * The most recent modification time of the materialized view table schema, represented as a Unix timestamp in milliseconds.
   * 
   * @example
   * 1795132800000
   */
  lastDDLTime?: number;
  /**
   * @remarks
   * The most recent modification time of the materialized view data, represented as a Unix timestamp in milliseconds.
   * 
   * @example
   * 1795132800000
   */
  lastModifyTime?: number;
  /**
   * @remarks
   * The start time of the most recent refresh, represented as a Unix timestamp in seconds. The value is 0 if no refresh record exists.
   * 
   * @example
   * 1795132800
   */
  lastRefreshBeginTime?: number;
  /**
   * @remarks
   * The end time of the most recent refresh, represented as a Unix timestamp in seconds. The value is 0 if no refresh record exists.
   * 
   * @example
   * 1795132800
   */
  lastRefreshEndTime?: number;
  /**
   * @remarks
   * The lifecycle of the materialized view, in days.
   * 
   * @example
   * 30
   */
  lifeCycle?: string;
  /**
   * @remarks
   * The name of the materialized view.
   * 
   * @example
   * mv_sales_daily
   */
  name?: string;
  /**
   * @remarks
   * The owner of the materialized view.
   * 
   * @example
   * example_owner
   */
  owner?: string;
  /**
   * @remarks
   * The name of the MaxCompute project.
   * 
   * @example
   * example_project
   */
  project?: string;
  /**
   * @remarks
   * The query statement in the definition of the materialized view.
   * 
   * @example
   * SELECT sales_date, SUM(amount) AS amount FROM sales GROUP BY sales_date
   */
  query?: string;
  /**
   * @remarks
   * The cron expression for automatic refresh.
   * 
   * @example
   * 0 0 * * * ?
   */
  refreshCron?: string;
  /**
   * @remarks
   * The refresh history of the materialized view.
   */
  refreshHistory?: GetMaterializedViewResponseBodyDataRefreshHistory[];
  /**
   * @remarks
   * The automatic refresh interval, in minutes.
   * 
   * @example
   * 60
   */
  refreshIntervalMinutes?: number;
  /**
   * @remarks
   * The number of rows recorded in the view. This field is omitted if no statistical result is available.
   * 
   * @example
   * 1024
   */
  rowCount?: number;
  /**
   * @remarks
   * The cumulative amount of saved calculations, calculated by multiplying the scan volume by the complexity.
   * 
   * @example
   * 5368709120
   */
  savedCalculation?: number;
  /**
   * @remarks
   * The amount of saved calculations on the previous statistical day, calculated by multiplying the scan volume by the complexity.
   * 
   * @example
   * 1073741824
   */
  savedCalculationLastDay?: number;
  /**
   * @remarks
   * The cumulative saved compute resource usage, measured in CU hours.
   * 
   * @example
   * 14.5
   */
  savedCu?: number;
  /**
   * @remarks
   * The saved compute resource usage on the previous statistical day, measured in CU hours.
   * 
   * @example
   * 2.8
   */
  savedCuLastDay?: number;
  /**
   * @remarks
   * The cumulative job computing time saved, in seconds.
   * 
   * @example
   * 4800
   */
  savedTime?: number;
  /**
   * @remarks
   * The job computing time saved on the previous statistical day, in seconds.
   * 
   * @example
   * 900
   */
  savedTimeLastDay?: number;
  /**
   * @remarks
   * The name of the schema to which the materialized view belongs.
   * 
   * @example
   * default
   */
  schema?: string;
  /**
   * @remarks
   * The storage space occupied by the materialized view, in bytes.
   * 
   * @example
   * 1048576
   */
  size?: number;
  /**
   * @remarks
   * The creation status. Valid values: CREATED: Created. CREATING: Creating. NOT_CREATE: Not created. UNKNOWN: Unknown.
   * 
   * @example
   * CREATED
   */
  status?: string;
  /**
   * @remarks
   * The cumulative number of times the materialized view has been used by jobs.
   * 
   * @example
   * 36
   */
  usedCount?: number;
  /**
   * @remarks
   * The number of times the materialized view was used by jobs on the previous statistical day.
   * 
   * @example
   * 8
   */
  usedCountLastDay?: number;
  static names(): { [key: string]: string } {
    return {
      createTime: 'createTime',
      enableAutoRefresh: 'enableAutoRefresh',
      id: 'id',
      isPartitioned: 'isPartitioned',
      lastDDLTime: 'lastDDLTime',
      lastModifyTime: 'lastModifyTime',
      lastRefreshBeginTime: 'lastRefreshBeginTime',
      lastRefreshEndTime: 'lastRefreshEndTime',
      lifeCycle: 'lifeCycle',
      name: 'name',
      owner: 'owner',
      project: 'project',
      query: 'query',
      refreshCron: 'refreshCron',
      refreshHistory: 'refreshHistory',
      refreshIntervalMinutes: 'refreshIntervalMinutes',
      rowCount: 'rowCount',
      savedCalculation: 'savedCalculation',
      savedCalculationLastDay: 'savedCalculationLastDay',
      savedCu: 'savedCu',
      savedCuLastDay: 'savedCuLastDay',
      savedTime: 'savedTime',
      savedTimeLastDay: 'savedTimeLastDay',
      schema: 'schema',
      size: 'size',
      status: 'status',
      usedCount: 'usedCount',
      usedCountLastDay: 'usedCountLastDay',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'number',
      enableAutoRefresh: 'boolean',
      id: 'string',
      isPartitioned: 'boolean',
      lastDDLTime: 'number',
      lastModifyTime: 'number',
      lastRefreshBeginTime: 'number',
      lastRefreshEndTime: 'number',
      lifeCycle: 'string',
      name: 'string',
      owner: 'string',
      project: 'string',
      query: 'string',
      refreshCron: 'string',
      refreshHistory: { 'type': 'array', 'itemType': GetMaterializedViewResponseBodyDataRefreshHistory },
      refreshIntervalMinutes: 'number',
      rowCount: 'number',
      savedCalculation: 'number',
      savedCalculationLastDay: 'number',
      savedCu: 'number',
      savedCuLastDay: 'number',
      savedTime: 'number',
      savedTimeLastDay: 'number',
      schema: 'string',
      size: 'number',
      status: 'string',
      usedCount: 'number',
      usedCountLastDay: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.refreshHistory)) {
      $dara.Model.validateArray(this.refreshHistory);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMaterializedViewResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details and benefits of the materialized view.
   */
  data?: GetMaterializedViewResponseBodyData;
  /**
   * @remarks
   * The error code returned when the request fails.
   * 
   * @example
   * InvalidArgument
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * The specified parameter is invalid.
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the request.
   * 
   * @example
   * 200
   */
  httpCode?: number;
  /**
   * @remarks
   * The unique identifier of the API request. Provide this identifier when troubleshooting call issues.
   * 
   * @example
   * 0be3e0aa16667684362147582e038f
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetMaterializedViewResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

