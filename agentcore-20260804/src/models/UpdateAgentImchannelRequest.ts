// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAgentIMChannelRequestBodyChannelConfig extends $dara.Model {
  /**
   * @remarks
   * Specifies whether members in the same group chat share the session context. Default value: false.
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

export class UpdateAgentIMChannelRequestBody extends $dara.Model {
  /**
   * @remarks
   * The channel behavior configuration. If provided, it fully replaces the existing configuration. An empty object restores the default values.
   */
  channelConfig?: UpdateAgentIMChannelRequestBodyChannelConfig;
  /**
   * @remarks
   * Specifies whether the IM channel is enabled. Default value: true.
   */
  enabled?: boolean;
  /**
   * @remarks
   * Optional. If omitted, the original protocol is used. If provided, the service verifies whether the current active version of the bound endpoint supports the protocol after the configuration is saved.
   * 
   * @example
   * OPENAI_CHAT_COMPLETIONS
   */
  protocolType?: string;
  /**
   * @remarks
   * The ID of the bound ServiceEndpoint. The endpoint must belong to the specified agent and its current version, and must be ready and have a public address.
   * 
   * @example
   * se-1
   */
  serviceEndpointId?: string;
  static names(): { [key: string]: string } {
    return {
      channelConfig: 'channelConfig',
      enabled: 'enabled',
      protocolType: 'protocolType',
      serviceEndpointId: 'serviceEndpointId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channelConfig: UpdateAgentIMChannelRequestBodyChannelConfig,
      enabled: 'boolean',
      protocolType: 'string',
      serviceEndpointId: 'string',
    };
  }

  validate() {
    if(this.channelConfig && typeof (this.channelConfig as any).validate === 'function') {
      (this.channelConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateAgentIMChannelRequest extends $dara.Model {
  /**
   * @remarks
   * The request body.
   */
  body?: UpdateAgentIMChannelRequestBody;
  /**
   * @remarks
   * The reserved idempotency token. The backend does not provide persistent idempotency guarantees in the current phase.
   * 
   * @example
   * client-token-1
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: UpdateAgentIMChannelRequestBody,
      clientToken: 'string',
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

