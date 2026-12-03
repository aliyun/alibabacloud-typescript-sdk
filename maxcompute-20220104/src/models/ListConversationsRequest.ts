// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListConversationsRequest extends $dara.Model {
  /**
   * @remarks
   * The agent type used to filter results. Valid values: MaxAgent (MaxCompute intelligent assistant, default value) and DataAgent (data analytics agent).
   * 
   * @example
   * DataAgent
   */
  agentType?: string;
  /**
   * @remarks
   * The session ID used for exact match filtering. The maximum length is 128 characters.
   * 
   * @example
   * 123456789012****#cn-shanghai#1ee04bea-0488-46b6-b85b-827e3cd37e55
   */
  conversationId?: string;
  /**
   * @remarks
   * The keyword used to filter results by matching session titles. The maximum length is 100 characters.
   * 
   * @example
   * Sales analysis
   */
  keyword?: string;
  /**
   * @remarks
   * The maximum number of sessions to return in the current request. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Leave this parameter empty for the first query. For subsequent queries, pass the nextToken value returned in the previous response. An empty nextToken value in the response indicates that no more data is available.
   * 
   * @example
   * eyJvZmZzZXQiOjIwfQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The session status used to filter results. Valid values: active (active sessions, default value) and archived (archived sessions).
   * 
   * @example
   * active
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      agentType: 'agentType',
      conversationId: 'conversationId',
      keyword: 'keyword',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentType: 'string',
      conversationId: 'string',
      keyword: 'string',
      maxResults: 'number',
      nextToken: 'string',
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

