// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAutoClusterSuggestionResponseBodyDataAutoClusterList extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it. The example is provided only to illustrate the data type.
   * 
   * @example
   * 24
   * 
   * @deprecated
   */
  benefitJobCount?: number;
  /**
   * @remarks
   * The number of buckets for the cluster.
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
   * The observation interval used to generate the suggestion. The returned value starts with the number of observation days.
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
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it. The example is provided only to illustrate the data type.
   * 
   * @example
   * 8.5
   * 
   * @deprecated
   */
  savedCu?: number;
  /**
   * @remarks
   * The estimated net shuffle data volume saved, in GB. This value is calculated by subtracting the increased data volume on the write side from the saved data volume on the read side.
   * 
   * @example
   * 9.75
   */
  savedShuffle?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on it. The example is provided only to illustrate the data type.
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
   * The recommendation score. The baseline score is 5, and points are deducted based on related jobs and observation data. A higher score indicates that the suggestion should be reviewed with higher priority.
   * 
   * @example
   * 4
   */
  score?: number;
  /**
   * @remarks
   * The list of sort key column names within the cluster.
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

export class ListAutoClusterSuggestionResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of automatic clustering records on the current page.
   */
  autoClusterList?: ListAutoClusterSuggestionResponseBodyDataAutoClusterList[];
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
      autoClusterList: { 'type': 'array', 'itemType': ListAutoClusterSuggestionResponseBodyDataAutoClusterList },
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

export class ListAutoClusterSuggestionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The automatic clustering suggestions for the tenant.
   */
  data?: ListAutoClusterSuggestionResponseBodyData;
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
   * The unique identifier of the API request. Provide this identifier when troubleshooting API call issues.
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
      data: ListAutoClusterSuggestionResponseBodyData,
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

