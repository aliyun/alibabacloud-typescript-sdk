// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListWorkspaceCrossAccountAcrConfigAgentsResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The stable identifier of the associated agent.
   * 
   * This parameter is required.
   * 
   * @example
   * agent-orders
   */
  agentId?: string;
  /**
   * @remarks
   * The display name of the associated agent.
   * 
   * This parameter is required.
   * 
   * @example
   * Order Assistant
   */
  agentName?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'agentId',
      agentName: 'agentName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      agentName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWorkspaceCrossAccountAcrConfigAgentsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code.
   * 
   * This parameter is required.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The current pull role from the same snapshot as the confirmation credential.
   * 
   * This parameter is required.
   * 
   * @example
   * acs:ram::1234567890123456:role/acr-pull
   */
  currentPullRoleArn?: string;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * This parameter is required.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The impact confirmation credential issued by the server. The credential is bound to the tenant, workspace, instance, current role revision, and the complete set of associated agent IDs. A credential is also issued for an empty list.
   * 
   * This parameter is required.
   * 
   * @example
   * opaque-confirmation
   */
  impactToken?: string;
  /**
   * @remarks
   * The associated agents on the current page.
   * 
   * This parameter is required.
   */
  items?: ListWorkspaceCrossAccountAcrConfigAgentsResponseBodyItems[];
  /**
   * @remarks
   * If maxResults is omitted or set to 0 in the request, the default page size of 20 is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The response message.
   * 
   * This parameter is required.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The cursor for the next page. This parameter is empty for the last page.
   * 
   * @example
   * opaque-cursor
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 12345678-1234-1234-1234-123456789012
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of deduplicated agents in the current snapshot.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      currentPullRoleArn: 'currentPullRoleArn',
      httpStatusCode: 'httpStatusCode',
      impactToken: 'impactToken',
      items: 'items',
      maxResults: 'maxResults',
      message: 'message',
      nextToken: 'nextToken',
      requestId: 'requestId',
      success: 'success',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      currentPullRoleArn: 'string',
      httpStatusCode: 'number',
      impactToken: 'string',
      items: { 'type': 'array', 'itemType': ListWorkspaceCrossAccountAcrConfigAgentsResponseBodyItems },
      maxResults: 'number',
      message: 'string',
      nextToken: 'string',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

