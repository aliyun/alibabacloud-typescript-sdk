// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListGitMergeRequestResultsResponseBodyPagingInfoResults extends $dara.Model {
  /**
   * @remarks
   * The command of the node.
   * 
   * @example
   * example
   */
  command?: string;
  /**
   * @remarks
   * The reason for the failure.
   * 
   * @example
   * example
   */
  message?: string;
  /**
   * @remarks
   * The UUID of the object.
   * 
   * @example
   * example
   */
  objectId?: string;
  /**
   * @remarks
   * The name of the object.
   * 
   * @example
   * example
   */
  objectName?: string;
  /**
   * @remarks
   * The execution status. Valid values: Init, Running, Success, and Failure.
   * 
   * @example
   * example
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      command: 'Command',
      message: 'Message',
      objectId: 'ObjectId',
      objectName: 'ObjectName',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      command: 'string',
      message: 'string',
      objectId: 'string',
      objectName: 'string',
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

export class ListGitMergeRequestResultsResponseBodyPagingInfo extends $dara.Model {
  /**
   * @remarks
   * The page number.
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
   * 1
   */
  pageSize?: number;
  /**
   * @remarks
   * The list of resources on the current page.
   * 
   * @example
   * example
   */
  results?: ListGitMergeRequestResultsResponseBodyPagingInfoResults[];
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      results: 'Results',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      results: { 'type': 'array', 'itemType': ListGitMergeRequestResultsResponseBodyPagingInfoResults },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.results)) {
      $dara.Model.validateArray(this.results);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGitMergeRequestResultsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination information.
   * 
   * @example
   * example
   */
  pagingInfo?: ListGitMergeRequestResultsResponseBodyPagingInfo;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * request-id
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      pagingInfo: 'PagingInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pagingInfo: ListGitMergeRequestResultsResponseBodyPagingInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(this.pagingInfo && typeof (this.pagingInfo as any).validate === 'function') {
      (this.pagingInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

