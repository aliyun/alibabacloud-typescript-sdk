// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAgentIMChannelResponseBodyDataChannelConfig extends $dara.Model {
  /**
   * @remarks
   * Specifies whether members in the same group chat share the session context. This feature is disabled by default.
   * 
   * @example
   * false
   */
  groupSession?: boolean;
  /**
   * @remarks
   * Specifies whether to display the thinking process in IM messages. Default value: false.
   */
  showThinking?: boolean;
  /**
   * @remarks
   * Specifies whether to display the tool calling process in IM messages. Default value: false.
   */
  showToolCalls?: boolean;
  static names(): { [key: string]: string } {
    return {
      groupSession: 'groupSession',
      showThinking: 'showThinking',
      showToolCalls: 'showToolCalls',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupSession: 'boolean',
      showThinking: 'boolean',
      showToolCalls: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentIMChannelResponseBodyDataCredentialSummary extends $dara.Model {
  /**
   * @remarks
   * The list of configured secret field names. Secret values are not included.
   */
  configuredSecretFields?: string[];
  /**
   * @remarks
   * The non-sensitive credential fields and their values.
   */
  nonSecretFields?: { [key: string]: string };
  static names(): { [key: string]: string } {
    return {
      configuredSecretFields: 'configuredSecretFields',
      nonSecretFields: 'nonSecretFields',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configuredSecretFields: { 'type': 'array', 'itemType': 'string' },
      nonSecretFields: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.configuredSecretFields)) {
      $dara.Model.validateArray(this.configuredSecretFields);
    }
    if(this.nonSecretFields) {
      $dara.Model.validateMap(this.nonSecretFields);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentIMChannelResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The agent ID.
   * 
   * @example
   * agent-1
   */
  agentId?: string;
  /**
   * @remarks
   * The protocol that is configured for the channel in AppFlow. The value is null if no connection flow is configured.
   * 
   * @example
   * OPENAI_CHAT_COMPLETIONS
   * 
   * **if can be null:**
   * true
   */
  appliedProtocolType?: string;
  /**
   * @remarks
   * The channel behavior configuration.
   */
  channelConfig?: CreateAgentIMChannelResponseBodyDataChannelConfig;
  /**
   * @remarks
   * The IM channel type. Valid values: DINGTALK (DingTalk), FEISHU (Lark), and WECOM (WeCom).
   * 
   * @example
   * DINGTALK
   */
  channelType?: string;
  /**
   * @remarks
   * The creation time in RFC 3339 format.
   * 
   * @example
   * 2026-01-01T00:00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The summary of the channel credentials. Only non-sensitive fields and the names of configured secret fields are returned. Secret values are not returned.
   */
  credentialSummary?: CreateAgentIMChannelResponseBodyDataCredentialSummary;
  /**
   * @remarks
   * Specifies whether to enable the IM channel. Default value: true.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The public network access address of the attached service endpoint.
   * 
   * @example
   * https://agent.example.com
   */
  endpointUrl?: string;
  /**
   * @remarks
   * The IM channel ID.
   * 
   * @example
   * imc-1
   */
  imChannelId?: string;
  /**
   * @remarks
   * The ID of the bound service endpoint. The endpoint must belong to the specified agent and its current version, be in the ready state, and have a public address.
   * 
   * @example
   * se-1
   */
  serviceEndpointId?: string;
  /**
   * @remarks
   * The IM channel status. Valid values:
   * - CREATING: creating
   * - READY: ready
   * - UPDATING: updating
   * - FAILED: failed
   * - DELETING: deleting
   * - DELETE_FAILED: deletion failed
   * 
   * @example
   * READY
   */
  status?: string;
  /**
   * @remarks
   * The reason for the current status of the IM channel.
   * 
   * @example
   * AppFlow creation failed
   */
  statusReason?: string;
  /**
   * @remarks
   * The update time in RFC 3339 format.
   * 
   * @example
   * 2026-01-01T00:00:00Z
   */
  updateTime?: string;
  /**
   * @remarks
   * This parameter is returned only when you call GetAgentIMChannel to query a ready TEAMS channel and the query is successful. Configure this address as the message endpoint for the Teams bot.
   * 
   * @example
   * https://hooks.example.com/teams
   */
  webhookUrl?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * ws-1
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      agentId: 'agentId',
      appliedProtocolType: 'appliedProtocolType',
      channelConfig: 'channelConfig',
      channelType: 'channelType',
      createTime: 'createTime',
      credentialSummary: 'credentialSummary',
      enabled: 'enabled',
      endpointUrl: 'endpointUrl',
      imChannelId: 'imChannelId',
      serviceEndpointId: 'serviceEndpointId',
      status: 'status',
      statusReason: 'statusReason',
      updateTime: 'updateTime',
      webhookUrl: 'webhookUrl',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      appliedProtocolType: 'string',
      channelConfig: CreateAgentIMChannelResponseBodyDataChannelConfig,
      channelType: 'string',
      createTime: 'string',
      credentialSummary: CreateAgentIMChannelResponseBodyDataCredentialSummary,
      enabled: 'boolean',
      endpointUrl: 'string',
      imChannelId: 'string',
      serviceEndpointId: 'string',
      status: 'string',
      statusReason: 'string',
      updateTime: 'string',
      webhookUrl: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.channelConfig && typeof (this.channelConfig as any).validate === 'function') {
      (this.channelConfig as any).validate();
    }
    if(this.credentialSummary && typeof (this.credentialSummary as any).validate === 'function') {
      (this.credentialSummary as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAgentIMChannelResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. The value is SUCCESS if the request is successful.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The information about the created IM channel.
   */
  data?: CreateAgentIMChannelResponseBodyData;
  /**
   * @remarks
   * The HTTP status code. The value is 200 if the request is successful.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The message about the request processing result.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1a2b3c4d-xxxx-xxxx-xxxx-xxxxxxxxxxxx
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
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
      data: CreateAgentIMChannelResponseBodyData,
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

