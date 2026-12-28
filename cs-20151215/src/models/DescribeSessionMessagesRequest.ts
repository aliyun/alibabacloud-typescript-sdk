// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSessionMessagesRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of messages to return per page. Valid values: 1 to 100. Specify this parameter for the first paging query.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The next_token returned from the previous page. Omit this parameter for the first query. If only the token is provided without specifying max_results, a maximum of 100 messages are returned per page.
   * 
   * @example
   * eyJpZCI6MTAwfQ==
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'max_results',
      nextToken: 'next_token',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

