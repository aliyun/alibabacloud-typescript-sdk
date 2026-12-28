// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAiAgentRegistrationsResponseBodyAgentList extends $dara.Model {
  /**
   * @remarks
   * The main feature description of the AI agent.
   * 
   * @example
   * Automatically performs root cause analysis on alerts, generates analysis reports, and sends notifications
   */
  description?: string;
  /**
   * @remarks
   * The English feature description of the AI agent.
   * 
   * @example
   * Automatically performs root cause analysis on alerts, generates reports, and notifies.
   */
  descriptionEn?: string;
  /**
   * @remarks
   * The primary display name of the AI agent.
   * 
   * @example
   * Intelligent Root Cause Analysis Agent
   */
  name?: string;
  /**
   * @remarks
   * The English display name of the AI agent.
   * 
   * @example
   * RCA Agent
   */
  nameEn?: string;
  /**
   * @remarks
   * The maximum rate for delivering events to the AI agent, in events per minute.
   * 
   * @example
   * 5000
   */
  rateLimitPerMin?: number;
  /**
   * @remarks
   * The source of the AI agent registration record. `SYSTEM` indicates a system-level registration.
   * 
   * @example
   * SYSTEM
   */
  source?: string;
  /**
   * @remarks
   * The registration status of the AI agent. `ACTIVE` indicates that the AI agent is enabled.
   * 
   * @example
   * ACTIVE
   */
  status?: string;
  /**
   * @remarks
   * The unique identifier of the AI agent.
   * 
   * @example
   * agent-rca-001
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      descriptionEn: 'descriptionEn',
      name: 'name',
      nameEn: 'nameEn',
      rateLimitPerMin: 'rateLimitPerMin',
      source: 'source',
      status: 'status',
      uuid: 'uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      descriptionEn: 'string',
      name: 'string',
      nameEn: 'string',
      rateLimitPerMin: 'number',
      source: 'string',
      status: 'string',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAiAgentRegistrationsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of enabled AI agent registration records returned on the current page.
   */
  agentList?: ListAiAgentRegistrationsResponseBodyAgentList[];
  /**
   * @remarks
   * The actual maximum number of records returned per page used by the server.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token used to query the next page. If a non-empty value is returned, pass it as is to the `nextToken` parameter in the next request. An empty string indicates that no more pages are available.
   * 
   * @example
   * c3lzOjIw
   */
  nextToken?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 12A3B456-78CD-490E-90A1-00000000B002
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of registration records that meet the query conditions, returned in the first query. Subsequent pages return `-1`. You can use the total count returned on the first page.
   * 
   * @example
   * 21
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      agentList: 'agentList',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentList: { 'type': 'array', 'itemType': ListAiAgentRegistrationsResponseBodyAgentList },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.agentList)) {
      $dara.Model.validateArray(this.agentList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

