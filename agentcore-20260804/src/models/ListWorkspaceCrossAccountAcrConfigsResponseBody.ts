// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListWorkspaceCrossAccountAcrConfigsResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The ACR Enterprise instance ID of the account to which the image belongs. The instance is in the same region as the current workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * cri-example
   */
  instanceId?: string;
  /**
   * @remarks
   * The ACR instance name.
   * 
   * This parameter is required.
   * 
   * @example
   * Production image instance
   */
  instanceName?: string;
  /**
   * @remarks
   * The RAM pull role ARN of the account to which the image belongs. The role trusts agentcore.aliyuncs.com and can query the instance.
   * 
   * This parameter is required.
   * 
   * @example
   * acs:ram::1234567890123456:role/acr-pull
   */
  pullRoleArn?: string;
  /**
   * @remarks
   * The number of agents that use this instance in at least one running version within the current workspace. The count is deduplicated by agentId and includes agents with direct pull and cache enabled.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  relatedAgentCount?: number;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'instanceId',
      instanceName: 'instanceName',
      pullRoleArn: 'pullRoleArn',
      relatedAgentCount: 'relatedAgentCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      instanceName: 'string',
      pullRoleArn: 'string',
      relatedAgentCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWorkspaceCrossAccountAcrConfigsResponseBody extends $dara.Model {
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
   * The instance configurations on the current page.
   * 
   * This parameter is required.
   */
  items?: ListWorkspaceCrossAccountAcrConfigsResponseBodyItems[];
  /**
   * @remarks
   * The actual number of items per page. If maxResults is omitted or set to 0 in the request, the default page size of 20 is returned.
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
   * The cursor for the next page. Empty for the last page.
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
   * The total number of configurations matched under the current query conditions.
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
      httpStatusCode: 'httpStatusCode',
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
      httpStatusCode: 'number',
      items: { 'type': 'array', 'itemType': ListWorkspaceCrossAccountAcrConfigsResponseBodyItems },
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

