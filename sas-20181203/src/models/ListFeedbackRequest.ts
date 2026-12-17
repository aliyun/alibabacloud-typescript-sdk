// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListFeedbackRequest extends $dara.Model {
  /**
   * @remarks
   * The number of the current page displayed in a paged query. When using paging, if no Settings are specified, page 1 is displayed by default.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The number of entries to return per page in a paginated query. Valid values: 1 to 100. Default value: 10.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token that specifies the position from which to start reading. If you leave this parameter empty, the query starts from the beginning.
   * 
   * > You do not need to specify this parameter in the first call. The response includes the NextToken value for the second call. Each subsequent response includes the NextToken value for the next call.
   * 
   * @example
   * AAAAAV3MpHK1AP0pfERHZN5pu6k+AtdhNE3kgQEK36GujZ5on+tWdc+4WoaoMP/kUNxxxx
   */
  nextToken?: string;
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
   * Specifies whether to use the NextToken method to retrieve the feedback ticket list. Default value: **false**. Valid values:
   * - **true**: Use the NextToken method.
   * - **false**: Do not use the NextToken method.
   * 
   * > If **UseNextToken** is set to **true** and **CurrentPage** is not empty, the NextToken method is used.
   * 
   * @example
   * false
   */
  useNextToken?: boolean;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      lang: 'Lang',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      readStatus: 'ReadStatus',
      useNextToken: 'UseNextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      lang: 'string',
      maxResults: 'number',
      nextToken: 'string',
      readStatus: 'number',
      useNextToken: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

