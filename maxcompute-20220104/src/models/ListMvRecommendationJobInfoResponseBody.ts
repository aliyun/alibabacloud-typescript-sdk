// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMvRecommendationJobInfoResponseBodyDataMvRecommendationJobInfoList extends $dara.Model {
  /**
   * @remarks
   * The execution duration of the job, in seconds.
   * 
   * @example
   * 120
   */
  executeSeconds?: number;
  /**
   * @remarks
   * The node ID in the external scheduling system.
   * 
   * @example
   * 12345678
   */
  extNodeId?: string;
  /**
   * @remarks
   * The task ID in the external scheduling system.
   * 
   * @example
   * 87654321
   */
  extTaskId?: string;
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
   * The ID of the job instance associated with the recommendation.
   * 
   * @example
   * 20261120000000000g1a2b3c4
   */
  instId?: string;
  /**
   * @remarks
   * The name of the user to whom the job belongs.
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
   * The SQL statement executed by the job.
   * 
   * @example
   * SELECT SUM(amount) FROM sales
   */
  query?: string;
  /**
   * @remarks
   * The start time of the job. The time is returned in the yyyy-MM-dd HH:mm:ss format and can include fractional seconds.
   * 
   * @example
   * 2026-11-20 08:30:12.0
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      executeSeconds: 'executeSeconds',
      extNodeId: 'extNodeId',
      extTaskId: 'extTaskId',
      id: 'id',
      instId: 'instId',
      owner: 'owner',
      project: 'project',
      query: 'query',
      startTime: 'startTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      executeSeconds: 'number',
      extNodeId: 'string',
      extTaskId: 'string',
      id: 'string',
      instId: 'string',
      owner: 'string',
      project: 'string',
      query: 'string',
      startTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListMvRecommendationJobInfoResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The details of the jobs associated with the materialized view recommendation.
   */
  mvRecommendationJobInfoList?: ListMvRecommendationJobInfoResponseBodyDataMvRecommendationJobInfoList[];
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
      mvRecommendationJobInfoList: 'mvRecommendationJobInfoList',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mvRecommendationJobInfoList: { 'type': 'array', 'itemType': ListMvRecommendationJobInfoResponseBodyDataMvRecommendationJobInfoList },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.mvRecommendationJobInfoList)) {
      $dara.Model.validateArray(this.mvRecommendationJobInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListMvRecommendationJobInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The jobs that may benefit from the recommendation and the pagination information.
   */
  data?: ListMvRecommendationJobInfoResponseBodyData;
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
   * The unique ID of the API request. You can use this ID to troubleshoot API call issues.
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
      data: ListMvRecommendationJobInfoResponseBodyData,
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

