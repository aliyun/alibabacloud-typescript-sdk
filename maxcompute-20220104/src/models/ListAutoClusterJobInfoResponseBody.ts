// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAutoClusterJobInfoResponseBodyDataAutoClusterJobList extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on this field. The example is provided only to illustrate the data type.
   * 
   * @example
   * 10293847
   * 
   * @deprecated
   */
  extNodeId?: string;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on this field. The example is provided only to illustrate the data type.
   * 
   * @example
   * 20261014010101234a1b2c3d4
   * 
   * @deprecated
   */
  instId?: string;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on this field. The example is provided only to illustrate the data type.
   * 
   * @example
   * 1
   * 
   * @deprecated
   */
  priority?: number;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated and is no longer returned. Do not rely on this field. The example is provided only to illustrate the data type.
   * 
   * @example
   * analytics_prod
   * 
   * @deprecated
   */
  project?: string;
  /**
   * @remarks
   * The compute resources saved by auto-clustering, in CU hours.
   * 
   * @example
   * 12.5
   */
  savedCu?: number;
  /**
   * @remarks
   * The shuffle data volume saved by auto-clustering, in GB.
   * 
   * @example
   * 9.75
   */
  savedShuffle?: number;
  /**
   * @remarks
   * The job duration saved by auto-clustering, in seconds.
   * 
   * @example
   * 18.25
   */
  savedTime?: number;
  /**
   * @remarks
   * The job signature, which is used to identify similar jobs.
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

export class ListAutoClusterJobInfoResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of job benefit records on the current page.
   */
  autoClusterJobList?: ListAutoClusterJobInfoResponseBodyDataAutoClusterJobList[];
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
      autoClusterJobList: { 'type': 'array', 'itemType': ListAutoClusterJobInfoResponseBodyDataAutoClusterJobList },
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

export class ListAutoClusterJobInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The query results of the actual benefits of auto-clustering by job signature.
   */
  data?: ListAutoClusterJobInfoResponseBodyData;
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
   * The unique identifier of the API request. Provide this identifier when troubleshooting issues.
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
      data: ListAutoClusterJobInfoResponseBodyData,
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

