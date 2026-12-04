// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMvRecommendationsByProjectResponseBodyDataMvRecommendationList extends $dara.Model {
  /**
   * @remarks
   * The summary of the recommended query.
   * 
   * @example
   * Summarize sales by sales date
   */
  abstractInfo?: string;
  /**
   * @remarks
   * The estimated computing resources required to create the materialized view. This value is calculated by multiplying the scan size by the complexity.
   * 
   * @example
   * 1610612736
   */
  calculations?: number;
  /**
   * @remarks
   * The computational complexity coefficient of the recommended query.
   * 
   * @example
   * 1.5
   */
  complexity?: number;
  /**
   * @remarks
   * The ID of the materialized view recommendation. You can obtain the ID from the recommendation list.
   * 
   * @example
   * a7b1d9e0f43c25a8
   */
  id?: string;
  /**
   * @remarks
   * Indicates whether the materialized view corresponding to the recommendation has been created. This parameter is returned only when a creation record exists.
   */
  isCreated?: boolean;
  /**
   * @remarks
   * The recommendation level. You can use this level for sorting.
   * 
   * @example
   * 3
   */
  level?: number;
  /**
   * @remarks
   * The project where the created materialized view resides. This parameter is returned only when a creation record exists.
   * 
   * @example
   * example_project
   */
  projectLocated?: string;
  /**
   * @remarks
   * The list of projects involved in the recommendation.
   */
  projects?: string[];
  /**
   * @remarks
   * The query statement recommended for creating the materialized view.
   * 
   * @example
   * SELECT sales_date, SUM(amount) AS amount FROM sales GROUP BY sales_date
   */
  query?: string;
  /**
   * @remarks
   * The date of the recommendation analysis. The format is yyyyMMdd.
   * 
   * @example
   * 20261120
   */
  recommendDate?: string;
  /**
   * @remarks
   * The estimated amount of data to be scanned when the recommended materialized view is created. Unit: bytes.
   * 
   * @example
   * 1073741824
   */
  scanSize?: number;
  /**
   * @remarks
   * The recommendation score. You can use this score for sorting.
   * 
   * @example
   * 80
   */
  score?: number;
  /**
   * @remarks
   * The list of source tables involved in the recommended query.
   */
  tables?: string[];
  /**
   * @remarks
   * The ID of the MaxCompute tenant to which the recommendation belongs.
   * 
   * @example
   * 1234567890123456
   */
  tenantId?: string;
  /**
   * @remarks
   * The list of operation types included in the recommended query.
   */
  types?: string[];
  /**
   * @remarks
   * The estimated number of job instances that can benefit from the materialized view.
   * 
   * @example
   * 12
   */
  usedInstanceCount?: number;
  static names(): { [key: string]: string } {
    return {
      abstractInfo: 'abstractInfo',
      calculations: 'calculations',
      complexity: 'complexity',
      id: 'id',
      isCreated: 'isCreated',
      level: 'level',
      projectLocated: 'projectLocated',
      projects: 'projects',
      query: 'query',
      recommendDate: 'recommendDate',
      scanSize: 'scanSize',
      score: 'score',
      tables: 'tables',
      tenantId: 'tenantId',
      types: 'types',
      usedInstanceCount: 'usedInstanceCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      abstractInfo: 'string',
      calculations: 'number',
      complexity: 'number',
      id: 'string',
      isCreated: 'boolean',
      level: 'number',
      projectLocated: 'string',
      projects: { 'type': 'array', 'itemType': 'string' },
      query: 'string',
      recommendDate: 'string',
      scanSize: 'number',
      score: 'number',
      tables: { 'type': 'array', 'itemType': 'string' },
      tenantId: 'string',
      types: { 'type': 'array', 'itemType': 'string' },
      usedInstanceCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.projects)) {
      $dara.Model.validateArray(this.projects);
    }
    if(Array.isArray(this.tables)) {
      $dara.Model.validateArray(this.tables);
    }
    if(Array.isArray(this.types)) {
      $dara.Model.validateArray(this.types);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListMvRecommendationsByProjectResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The materialized view recommendations that meet the query conditions.
   */
  mvRecommendationList?: ListMvRecommendationsByProjectResponseBodyDataMvRecommendationList[];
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
   * The total number of records that meet the query conditions.
   * 
   * @example
   * 12
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      mvRecommendationList: 'mvRecommendationList',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mvRecommendationList: { 'type': 'array', 'itemType': ListMvRecommendationsByProjectResponseBodyDataMvRecommendationList },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.mvRecommendationList)) {
      $dara.Model.validateArray(this.mvRecommendationList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListMvRecommendationsByProjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The recommendation list and pagination information for the specified project.
   */
  data?: ListMvRecommendationsByProjectResponseBodyData;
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
      data: ListMvRecommendationsByProjectResponseBodyData,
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

