// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMaterializedViewsResponseBodyDataMaterializedViewListRefreshHistory extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * 0
   * 
   * @deprecated
   */
  endTime?: number;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * null
   * 
   * @deprecated
   */
  instId?: string;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * 0
   * 
   * @deprecated
   */
  startTime?: number;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * null
   * 
   * @deprecated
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

export class ListMaterializedViewsResponseBodyDataMaterializedViewList extends $dara.Model {
  /**
   * @remarks
   * The creation time of the materialized view. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1795132800000
   */
  createTime?: number;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @deprecated
   */
  enableAutoRefresh?: boolean;
  /**
   * @remarks
   * The recommendation ID corresponding to the materialized view.
   * 
   * @example
   * a7b1d9e0f43c25a8
   */
  id?: string;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * 0
   * 
   * @deprecated
   */
  lastRefreshBeginTime?: number;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * 0
   * 
   * @deprecated
   */
  lastRefreshEndTime?: number;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * null
   * 
   * @deprecated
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
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * null
   * 
   * @deprecated
   */
  query?: string;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * null
   * 
   * @deprecated
   */
  refreshCron?: string;
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @deprecated
   */
  refreshHistory?: ListMaterializedViewsResponseBodyDataMaterializedViewListRefreshHistory[];
  /**
   * @remarks
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * 0
   * 
   * @deprecated
   */
  refreshIntervalMinutes?: number;
  /**
   * @remarks
   * The cumulative saved computing volume, which is calculated by multiplying the scanned data volume by the complexity.
   * 
   * @example
   * 5368709120
   */
  savedCalculation?: number;
  /**
   * @remarks
   * The saved computing volume on the previous statistical day, which is calculated by multiplying the scanned data volume by the complexity.
   * 
   * @example
   * 1073741824
   */
  savedCalculationLastDay?: number;
  /**
   * @remarks
   * The cumulative saved compute resource usage. Unit: CU hours.
   * 
   * @example
   * 14.5
   */
  savedCu?: number;
  /**
   * @remarks
   * The saved compute resource usage on the previous statistical day. Unit: CU hours.
   * 
   * @example
   * 2.8
   */
  savedCuLastDay?: number;
  /**
   * @remarks
   * The cumulative saved computing duration of jobs. Unit: seconds.
   * 
   * @example
   * 4800
   */
  savedTime?: number;
  /**
   * @remarks
   * The saved computing duration of jobs on the previous statistical day. Unit: seconds.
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
   * **[Deprecated]** Do not rely on this field. This API operation does not populate this field.
   * 
   * @example
   * 0
   * 
   * @deprecated
   */
  size?: number;
  /**
   * @remarks
   * The creation status. Valid values: CREATED (created), CREATING (being created), NOT_CREATE (not created), and UNKNOWN (unknown).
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
      lastRefreshBeginTime: 'number',
      lastRefreshEndTime: 'number',
      lifeCycle: 'string',
      name: 'string',
      owner: 'string',
      project: 'string',
      query: 'string',
      refreshCron: 'string',
      refreshHistory: { 'type': 'array', 'itemType': ListMaterializedViewsResponseBodyDataMaterializedViewListRefreshHistory },
      refreshIntervalMinutes: 'number',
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

export class ListMaterializedViewsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The materialized views that meet the query conditions and their benefits.
   */
  materializedViewList?: ListMaterializedViewsResponseBodyDataMaterializedViewList[];
  /**
   * @remarks
   * The current page number.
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
   * The total number of records that meet the conditions.
   * 
   * @example
   * 12
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      materializedViewList: 'materializedViewList',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      materializedViewList: { 'type': 'array', 'itemType': ListMaterializedViewsResponseBodyDataMaterializedViewList },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.materializedViewList)) {
      $dara.Model.validateArray(this.materializedViewList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListMaterializedViewsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of materialized views and pagination information.
   */
  data?: ListMaterializedViewsResponseBodyData;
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
   * The unique ID of the API request. You can provide this ID to troubleshoot API call issues.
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
      data: ListMaterializedViewsResponseBodyData,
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

