// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListFileDetectCustomEventNameResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The name of the threat tag.
   * 
   * @example
   * WebShell
   */
  eventName?: string;
  /**
   * @remarks
   * The ID of the threat tag.
   * 
   * @example
   * 273698***
   */
  id?: number;
  static names(): { [key: string]: string } {
    return {
      eventName: 'EventName',
      id: 'Id',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventName: 'string',
      id: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListFileDetectCustomEventNameResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of entries on the current page.
   * 
   * @example
   * 10
   */
  count?: number;
  /**
   * @remarks
   * The page number of the current page in a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The maximum number of entries to return per request.
   * 
   * @example
   * 1000
   */
  maxResults?: number;
  /**
   * @remarks
   * The NextToken value returned for pagination.
   * 
   * @example
   * B604532DEF982B875E8360A6EFA3B***
   */
  nextToken?: string;
  /**
   * @remarks
   * The maximum number of entries per page in a paged query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries returned.
   * 
   * @example
   * 27
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      maxResults: 'number',
      nextToken: 'string',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListFileDetectCustomEventNameResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned data.
   */
  data?: ListFileDetectCustomEventNameResponseBodyData[];
  /**
   * @remarks
   * The pagination information.
   */
  pageInfo?: ListFileDetectCustomEventNameResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 3956048F-9D73-5EDB-834B-4827BB483977
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListFileDetectCustomEventNameResponseBodyData },
      pageInfo: ListFileDetectCustomEventNameResponseBodyPageInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

