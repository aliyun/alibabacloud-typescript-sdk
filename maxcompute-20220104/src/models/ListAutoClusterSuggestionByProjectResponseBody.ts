// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAutoClusterSuggestionByProjectResponseBodyDataAutoClusterList extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on this field. The example is provided only to illustrate the data type.
   * 
   * @example
   * 24
   * 
   * @deprecated
   */
  benefitJobCount?: number;
  /**
   * @remarks
   * The number of buckets in the cluster.
   * 
   * @example
   * 32
   */
  bucketNum?: number;
  /**
   * @remarks
   * The list of cluster key column names.
   */
  clusterKey?: string[];
  /**
   * @remarks
   * The recommended clustering type. A value of hash indicates hash clustering.
   * 
   * @example
   * hash
   */
  clusterType?: string;
  /**
   * @remarks
   * The observation interval used to generate the recommendation. The returned value starts with the number of observation days.
   * 
   * @example
   * 14 days in 20261001 - 20261014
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
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on this field. The example is provided only to illustrate the data type.
   * 
   * @example
   * 8.5
   * 
   * @deprecated
   */
  savedCu?: number;
  /**
   * @remarks
   * The estimated net savings in shuffle data volume, in GB. This value is calculated by subtracting the increase on the write side from the savings on the read side.
   * 
   * @example
   * 9.75
   */
  savedShuffle?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on this field. The example is provided only to illustrate the data type.
   * 
   * @example
   * 15.5
   * 
   * @deprecated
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
   * The recommendation score. The base score is 5. Points are deducted based on related jobs and observation data. A higher score indicates a higher priority for review.
   * 
   * @example
   * 4
   */
  score?: number;
  /**
   * @remarks
   * The list of sort column names in the cluster.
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

export class ListAutoClusterSuggestionByProjectResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of auto-clustering records on the current page.
   */
  autoClusterList?: ListAutoClusterSuggestionByProjectResponseBodyDataAutoClusterList[];
  /**
   * @remarks
   * The page number. Pages start from page 1. Default value: 1.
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
      autoClusterList: { 'type': 'array', 'itemType': ListAutoClusterSuggestionByProjectResponseBodyDataAutoClusterList },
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

export class ListAutoClusterSuggestionByProjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The auto-clustering recommendations for the project.
   */
  data?: ListAutoClusterSuggestionByProjectResponseBodyData;
  /**
   * @remarks
   * The error code returned if the request fails.
   * 
   * @example
   * InvalidArgument
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned if the request fails.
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
   * The ID of the request. You can use the ID to troubleshoot issues.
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
      data: ListAutoClusterSuggestionByProjectResponseBodyData,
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

