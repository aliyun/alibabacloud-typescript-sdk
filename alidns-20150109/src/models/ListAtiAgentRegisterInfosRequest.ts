// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAtiAgentRegisterInfosRequest extends $dara.Model {
  /**
   * @remarks
   * The display name of the agent.
   * 
   * @example
   * TestAgent
   */
  agentDisplayName?: string;
  /**
   * @remarks
   * The host address of the agent.
   * 
   * @example
   * www.example.com
   */
  agentHost?: string;
  /**
   * @remarks
   * The agent ID. The ID is assigned by China Internet Network Information Center (CNNIC) after real-name verification. The agent ID serves as the unique identifier that binds the agent to the real-name verified registrant.
   * 
   * @example
   * liuq@azt400
   */
  agentId?: string;
  /**
   * @remarks
   * The version of the agent.
   * 
   * @example
   * 1.0.0
   */
  agentVersion?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can generate the value on your client, but you must ensure that it is unique among different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * eyJhbGciOiJIUzI1NiIsInR5cC.....
   */
  clientToken?: string;
  /**
   * @remarks
   * The maximum number of entries to return for the current request.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The token that is used to start the next query.
   * 
   * @example
   * 4698691
   */
  nextToken?: string;
  /**
   * @remarks
   * The number of the page to return. Pages start from page 1. Default value: 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The paging size of the paged query.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  pageSize?: number;
  /**
   * @remarks
   * The status of the agent.
   * 
   * @example
   * Active
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      agentDisplayName: 'AgentDisplayName',
      agentHost: 'AgentHost',
      agentId: 'AgentId',
      agentVersion: 'AgentVersion',
      clientToken: 'ClientToken',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentDisplayName: 'string',
      agentHost: 'string',
      agentId: 'string',
      agentVersion: 'string',
      clientToken: 'string',
      maxResults: 'number',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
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

