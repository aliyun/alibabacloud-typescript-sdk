// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgentIMChannelsResponseBodyItemsChannelConfig extends $dara.Model {
  /**
   * @remarks
   * If enabled, members in the same group chat share the session context. Disabled by default.
   * 
   * @example
   * false
   */
  groupSession?: boolean;
  /**
   * @remarks
   * Indicates whether to display the thinking process in IM messages. Default value: false.
   */
  showThinking?: boolean;
  /**
   * @remarks
   * Indicates whether to display the tool calling process in IM messages. Default value: false.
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

export class ListAgentIMChannelsResponseBodyItemsCredentialSummary extends $dara.Model {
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

export class ListAgentIMChannelsResponseBodyItems extends $dara.Model {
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
   * The protocol configured for the channel in AppFlow. The value is null if no connection flow is configured.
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
   * The behavior configuration of the channel.
   */
  channelConfig?: ListAgentIMChannelsResponseBodyItemsChannelConfig;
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
   * The summary of the channel credentials. Only non-sensitive fields and configured secret field names are returned. Secret values are not returned.
   */
  credentialSummary?: ListAgentIMChannelsResponseBodyItemsCredentialSummary;
  /**
   * @remarks
   * Indicates whether the IM channel is enabled. Default value: true.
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
   * The IM channel status. Valid values: CREATING (Creating), READY (Ready), UPDATING (Updating), FAILED (Failed), DELETING (Deleting), and DELETE_FAILED (Delete failed).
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
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentId: 'string',
      appliedProtocolType: 'string',
      channelConfig: ListAgentIMChannelsResponseBodyItemsChannelConfig,
      channelType: 'string',
      createTime: 'string',
      credentialSummary: ListAgentIMChannelsResponseBodyItemsCredentialSummary,
      enabled: 'boolean',
      endpointUrl: 'string',
      imChannelId: 'string',
      serviceEndpointId: 'string',
      status: 'string',
      statusReason: 'string',
      updateTime: 'string',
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

export class ListAgentIMChannelsResponseBody extends $dara.Model {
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
   * The HTTP status code. The value is 200 if the request is successful.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The list of IM channels.
   */
  items?: ListAgentIMChannelsResponseBodyItems[];
  /**
   * @remarks
   * The maximum number of entries returned on a single page for the current request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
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
   * The token for the next page. An empty value indicates that the last page is reached.
   * 
   * @example
   * next-token-1
   */
  nextToken?: string;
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
  /**
   * @remarks
   * The total number of records that meet the specified conditions.
   * 
   * @example
   * 100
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
      items: { 'type': 'array', 'itemType': ListAgentIMChannelsResponseBodyItems },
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

