// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAutoClusterInfoByProjectResponseBodyDataAutoClusterList extends $dara.Model {
  /**
   * @remarks
   * The number of jobs that benefit from auto-clustering in the benefit statistics.
   * 
   * @example
   * 12
   */
  benefitJobCount?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on this field. The example is provided only to illustrate the data type.
   * 
   * @example
   * 64
   * 
   * @deprecated
   */
  bucketNum?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on this field.
   * 
   * @deprecated
   */
  clusterKey?: string[];
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on this field. The example is provided only to illustrate the data type.
   * 
   * @example
   * hash
   * 
   * @deprecated
   */
  clusterType?: string;
  /**
   * @remarks
   * The date when the clustering configuration of the table was last adjusted. The format is yyyyMMdd.
   * 
   * @example
   * 20251123
   */
  date?: string;
  /**
   * @remarks
   * The name of the MaxCompute project.
   * 
   * @example
   * analytics_prod
   */
  project?: string;
  /**
   * @remarks
   * The amount of computing resources saved by auto-clustering, in CU hours.
   * 
   * @example
   * 12.5
   */
  savedCu?: number;
  /**
   * @remarks
   * The amount of shuffle data saved by auto-clustering, in GB.
   * 
   * @example
   * 9.75
   */
  savedShuffle?: number;
  /**
   * @remarks
   * The job execution time saved by auto-clustering, in seconds.
   * 
   * @example
   * 18.25
   */
  savedTime?: number;
  /**
   * @remarks
   * The name of the schema to which the table belongs.
   * 
   * @example
   * sales
   */
  schema?: string;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on this field. The example is provided only to illustrate the data type.
   * 
   * @example
   * 4
   * 
   * @deprecated
   */
  score?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on this field.
   * 
   * @deprecated
   */
  sortKey?: string[];
  /**
   * @remarks
   * The name of the MaxCompute table.
   * 
   * @example
   * order_detail
   */
  table?: string;
  static names(): { [key: string]: string } {
    return {
      benefitJobCount: 'benefitJobCount',
      bucketNum: 'bucketNum',
      clusterKey: 'clusterKey',
      clusterType: 'clusterType',
      date: 'date',
      project: 'project',
      savedCu: 'savedCu',
      savedShuffle: 'savedShuffle',
      savedTime: 'savedTime',
      schema: 'schema',
      score: 'score',
      sortKey: 'sortKey',
      table: 'table',
    };
  }

  static types(): { [key: string]: any } {
    return {
      benefitJobCount: 'number',
      bucketNum: 'number',
      clusterKey: { 'type': 'array', 'itemType': 'string' },
      clusterType: 'string',
      date: 'string',
      project: 'string',
      savedCu: 'number',
      savedShuffle: 'number',
      savedTime: 'number',
      schema: 'string',
      score: 'number',
      sortKey: { 'type': 'array', 'itemType': 'string' },
      table: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.clusterKey)) {
      $dara.Model.validateArray(this.clusterKey);
    }
    if(Array.isArray(this.sortKey)) {
      $dara.Model.validateArray(this.sortKey);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAutoClusterInfoByProjectResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of auto-clustering records on the current page.
   */
  autoClusterList?: ListAutoClusterInfoByProjectResponseBodyDataAutoClusterList[];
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
   * The number of entries per page. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of records that match the current query conditions.
   * 
   * @example
   * 32
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      autoClusterList: 'autoClusterList',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoClusterList: { 'type': 'array', 'itemType': ListAutoClusterInfoByProjectResponseBodyDataAutoClusterList },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.autoClusterList)) {
      $dara.Model.validateArray(this.autoClusterList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAutoClusterInfoByProjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The results of listing tables that have actual benefit records of auto-clustering in the project.
   */
  data?: ListAutoClusterInfoByProjectResponseBodyData;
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
   * The unique identifier of the API request. You can provide this identifier when you troubleshoot call issues.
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
      data: ListAutoClusterInfoByProjectResponseBodyData,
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

