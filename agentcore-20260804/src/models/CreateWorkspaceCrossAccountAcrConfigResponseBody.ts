// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateWorkspaceCrossAccountAcrConfigResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ACR Enterprise instance ID of the account that owns the image. The instance must be in the same region as the current workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * cri-example
   */
  instanceId?: string;
  /**
   * @remarks
   * The Container Registry instance name.
   * 
   * This parameter is required.
   * 
   * @example
   * Production image instance
   */
  instanceName?: string;
  /**
   * @remarks
   * The RAM pull role ARN of the account that owns the image. The role must trust agentcore.aliyuncs.com and have permissions to query the instance.
   * 
   * This parameter is required.
   * 
   * @example
   * acs:ram::1234567890123456:role/acr-pull
   */
  pullRoleArn?: string;
  /**
   * @remarks
   * The number of agents that use this instance and have at least one running version in the current workspace. The count is deduplicated by agentId and includes agents that pull images directly and agents with caching enabled.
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

export class CreateWorkspaceCrossAccountAcrConfigResponseBody extends $dara.Model {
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
   * The saved cross-account Container Registry configuration for the workspace.
   * 
   * This parameter is required.
   */
  data?: CreateWorkspaceCrossAccountAcrConfigResponseBodyData;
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
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: CreateWorkspaceCrossAccountAcrConfigResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

