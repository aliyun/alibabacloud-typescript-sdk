// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListFeedbackResponseBodyFeedbacks extends $dara.Model {
  /**
   * @remarks
   * The time when the feedback ticket was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1773215949000
   */
  createTime?: number;
  /**
   * @remarks
   * The ID of the feedback ticket.
   * 
   * @example
   * 818a1fa5-42d8-48d8-8a24-8d67ed9e****
   */
  feedbackId?: string;
  /**
   * @remarks
   * Specifies whether the ticket is read. Valid values:
   * - **1**: Unread.
   * - **2**: Read.
   * 
   * @example
   * 1
   */
  readStatus?: number;
  /**
   * @remarks
   * The reply message for the feedback ticket.
   * 
   * @example
   * Thank you for your suggestion! The requested field has been published.
   */
  resultUserMessage?: string;
  /**
   * @remarks
   * The status of the feedback ticket. Valid values:
   * 
   * - **1**: Processing.
   * - **2**: Accepted.
   * - **3**: Rejected.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The feedback content.
   * 
   * @example
   * The \"field\" field needs to be made accessible.
   */
  userContent?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      feedbackId: 'FeedbackId',
      readStatus: 'ReadStatus',
      resultUserMessage: 'ResultUserMessage',
      status: 'Status',
      userContent: 'UserContent',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'number',
      feedbackId: 'string',
      readStatus: 'number',
      resultUserMessage: 'string',
      status: 'number',
      userContent: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListFeedbackResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of entries on the current page.
   * 
   * @example
   * 4
   */
  count?: number;
  /**
   * @remarks
   * The page number of the current page displayed in a paged query when using paging.
   * 
   * > This parameter is not returned if **UseNextToken** is set to **true**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The number of entries returned per page.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The NextToken value returned when the NextToken method is used.
   * 
   * > This parameter is returned only when the NextToken method is used. If this parameter is empty, no more data is available.
   * 
   * @example
   * AAAAAWWsWaKf+JGhJQiSgFAWTx8=
   */
  nextToken?: string;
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
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      maxResults: 'number',
      nextToken: 'string',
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

export class ListFeedbackResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of feedback tickets.
   */
  feedbacks?: ListFeedbackResponseBodyFeedbacks[];
  /**
   * @remarks
   * The pagination information of the query results.
   */
  pageInfo?: ListFeedbackResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * A0A81C3B-96DB-51D3-A8EE-31AF3209DD58
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      feedbacks: 'Feedbacks',
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      feedbacks: { 'type': 'array', 'itemType': ListFeedbackResponseBodyFeedbacks },
      pageInfo: ListFeedbackResponseBodyPageInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.feedbacks)) {
      $dara.Model.validateArray(this.feedbacks);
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

