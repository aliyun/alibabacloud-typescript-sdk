// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListLoopieThreadsRequest extends $dara.Model {
  /**
   * @remarks
   * Filters sessions by the name of the AgentSpace to which the sessions belong.
   * 
   * @example
   * demo-space
   */
  agentspace?: string;
  /**
   * @remarks
   * A reserved parameter. Omit this parameter when querying global assistant sessions.
   * 
   * @example
   * false
   */
  includeMission?: boolean;
  /**
   * @remarks
   * The maximum number of records to return per page.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Omit this parameter in the first query. For subsequent queries, pass the nextToken value from the previous response and keep the filter conditions unchanged.
   * 
   * @example
   * token-example-001
   */
  nextToken?: string;
  /**
   * @remarks
   * A reserved parameter. Omit this parameter when querying global assistant sessions.
   * 
   * @example
   * obj-abc123
   */
  objectId?: string;
  /**
   * @remarks
   * A reserved parameter. Omit this parameter when querying global assistant sessions.
   * 
   * @example
   * resource
   */
  objectType?: string;
  /**
   * @remarks
   * Filters sessions by status, such as active or archived. Sessions with completed conversations may have the archived status. Omit this parameter to query all historical sessions.
   * 
   * @example
   * active
   */
  status?: string;
  /**
   * @remarks
   * Filters sessions by session ID.
   * 
   * @example
   * thread-abc123
   */
  threadId?: string;
  static names(): { [key: string]: string } {
    return {
      agentspace: 'agentspace',
      includeMission: 'includeMission',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      objectId: 'objectId',
      objectType: 'objectType',
      status: 'status',
      threadId: 'threadId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentspace: 'string',
      includeMission: 'boolean',
      maxResults: 'number',
      nextToken: 'string',
      objectId: 'string',
      objectType: 'string',
      status: 'string',
      threadId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

