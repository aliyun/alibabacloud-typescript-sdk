// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAutoClusterSuggestionJobInfoResponseBodyDataAutoClusterJobList extends $dara.Model {
  /**
   * @remarks
   * The ID of the external scheduling node associated with the job.
   * 
   * @example
   * 120045678
   */
  extNodeId?: string;
  /**
   * @remarks
   * The ID of the MaxCompute job instance.
   * 
   * @example
   * 20251123081031234g8x2p2m
   */
  instId?: string;
  /**
   * @remarks
   * The priority of the job.
   * 
   * @example
   * 5
   */
  priority?: number;
  /**
   * @remarks
   * The name of the MaxCompute project where the job instance actually runs.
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
   * The estimated volume of shuffle data that can be saved by the instance, in GB.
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
   * The signature of the job, which is used to identify similar jobs.
   * 
   * @example
   * f3b45d318fa2c4fc6d25e167c2f48563
   */
  signature?: string;
  static names(): { [key: string]: string } {
    return {
      extNodeId: 'extNodeId',
      instId: 'instId',
      priority: 'priority',
      project: 'project',
      savedCu: 'savedCu',
      savedShuffle: 'savedShuffle',
      savedTime: 'savedTime',
      signature: 'signature',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extNodeId: 'string',
      instId: 'string',
      priority: 'number',
      project: 'string',
      savedCu: 'number',
      savedShuffle: 'number',
      savedTime: 'number',
      signature: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAutoClusterSuggestionJobInfoResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of job benefit records on the current page.
   */
  autoClusterJobList?: ListAutoClusterSuggestionJobInfoResponseBodyDataAutoClusterJobList[];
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
      autoClusterJobList: 'autoClusterJobList',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoClusterJobList: { 'type': 'array', 'itemType': ListAutoClusterSuggestionJobInfoResponseBodyDataAutoClusterJobList },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.autoClusterJobList)) {
      $dara.Model.validateArray(this.autoClusterJobList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAutoClusterSuggestionJobInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The results of listing jobs associated with auto-clustering recommendations for the table.
   */
  data?: ListAutoClusterSuggestionJobInfoResponseBodyData;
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
      data: ListAutoClusterSuggestionJobInfoResponseBodyData,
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

