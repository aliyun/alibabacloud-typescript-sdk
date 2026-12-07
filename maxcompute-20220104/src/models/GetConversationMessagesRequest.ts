// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetConversationMessagesRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of messages to return in this request. Valid values: 1 to 200. Default value: 50.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Leave this parameter empty for the first query. For subsequent queries, pass the nextToken value returned in the previous response. An empty nextToken value in the response indicates that no more data is available.
   * 
   * @example
   * eyJvZmZzZXQiOjUwfQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * Specifies whether to refresh the latest status of analysis runs in the conversation before reading the history. Valid values:
   * - true: Refreshes the status.
   * - false: Does not refresh the status.
   * Default value: false. The refresh results are returned in the runRefresh field.
   */
  refreshRuns?: boolean;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      refreshRuns: 'refreshRuns',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      refreshRuns: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

