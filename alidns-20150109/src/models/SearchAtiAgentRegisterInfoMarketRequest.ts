// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SearchAtiAgentRegisterInfoMarketRequest extends $dara.Model {
  /**
   * @remarks
   * Ensures the idempotence of the request. You can generate a value for this parameter on your client to ensure that the value is unique across different requests. The ClientToken parameter supports only ASCII characters and cannot exceed 64 characters in length. If you do not specify this parameter, the system automatically uses the RequestId of the API request as the ClientToken. The RequestId of each API request may be different.
   * 
   * @example
   * eyJhbGciOiJIUzI1NiIsInR5cC.....
   */
  clientToken?: string;
  /**
   * @remarks
   * The keyword used for search. The keyword matches the agent name, domain name, and description.
   * 
   * @example
   * example.com
   */
  keyword?: string;
  /**
   * @remarks
   * The number of entries to return per query.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token used to start the next query.
   * 
   * @example
   * 4698691
   */
  nextToken?: string;
  /**
   * @remarks
   * The page number. Pages start from page **1**. Default value: **1**.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The paging Settings for the number of entries to return on each page in a paged query. Maximum value: 100. Default value: 20.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The communication protocol standard followed by the agent endpoint, which determines how callers invoke and interact with the agent. Protocols and descriptions: MCP: Model Context Protocol, an agent tool calling protocol introduced by Anthropic. A2A: Agent-to-Agent Protocol, a cross-agent communication protocol introduced by Google. OpenAPI: standard RESTful API specification (Swagger/OpenAPI). Purpose: this protocol identity tells other agents or clients how to communicate with the agent. For example, the MCP protocol uses the MCP SDK, A2A uses the A2A SDK, and OpenAPI uses standard HTTP requests.
   * 
   * @example
   * mcp
   */
  protocol?: string;
  /**
   * @remarks
   * The agent status used to query agents.
   * 
   * @example
   * Active
   */
  status?: string;
  /**
   * @remarks
   * The trust level used to query agents.
   * 
   * @example
   * Basic authentication
   */
  trustLevel?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      keyword: 'Keyword',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      protocol: 'Protocol',
      status: 'Status',
      trustLevel: 'TrustLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      keyword: 'string',
      maxResults: 'number',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      protocol: 'string',
      status: 'string',
      trustLevel: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

