// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class ChatRequestCommunicationUserInfo extends $dara.Model {
  /**
   * @remarks
   * Optional string, up to 256 UTF-16 code units. null is not accepted. Passing an empty string for plain text requests can pass gateway validation. If the current turn or history messages contain media, it must be a non-whitespace string without control characters when provided. Omit if not used. Example: device-001.
   * 
   * @example
   * device-001
   */
  deviceId?: string;
  /**
   * @remarks
   * Can always be omitted. If omitted, the user remains anonymous and user memory is not enabled. It does not automatically become required because user mapping is configured. If explicitly provided, it is validated against the user binding/delegation rules of the business credentials. Not an Alibaba Cloud UID. Must be non-empty, up to 256 characters, and contain no leading or trailing whitespace or control characters. Example: user-001.
   * 
   * @example
   * user-001
   */
  userId?: string;
  /**
   * @remarks
   * Optional string. If omitted, no value is added. The business user IP declared by the customer, not used to replace the trusted source IP identified by the gateway. Empty strings are allowed, but null is not accepted. Example: 192.0.2.10.
   * 
   * @example
   * 192.0.2.10
   */
  userIp?: string;
  /**
   * @remarks
   * Optional string. If omitted, no value is added. Empty strings are allowed, but null is not accepted. Example: Sample User.
   * 
   * @example
   * Sample User
   */
  userName?: string;
  static names(): { [key: string]: string } {
    return {
      deviceId: 'deviceId',
      userId: 'userId',
      userIp: 'userIp',
      userName: 'userName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deviceId: 'string',
      userId: 'string',
      userIp: 'string',
      userName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ChatRequestCommunication extends $dara.Model {
  /**
   * @remarks
   * Conditionally required, depending on the application authorization of the business credentials. Can be omitted for fixed applications. If provided, it must match the bound value. Provided according to authorization in delegation scenarios. The identity value must be non-empty, up to 256 characters, and contain no leading or trailing whitespace or control characters. Example: example-app.
   * 
   * @example
   * example-app
   */
  appId?: string;
  /**
   * @remarks
   * Optional string. If omitted, no value is added and it is passed as is. Empty strings are allowed, but null or non-strings are not accepted. Example: customer-service. Not used as a trusted authentication identity.
   * 
   * @example
   * customer-service
   */
  appScene?: string;
  /**
   * @remarks
   * Required for each turn. GATEWAY or CLIENT, case-sensitive, no default. For GATEWAY, pass only the user message for the current turn. For CLIENT, pass paired user/assistant history and the user message for the current turn. Cannot be switched after the initial determination, otherwise a 409 error is returned. Must be placed in communication.historyOwner, not at the top level or in params.
   * 
   * This parameter is required.
   * 
   * @example
   * GATEWAY
   */
  historyOwner?: string;
  /**
   * @remarks
   * Required. Must be exactly the same as X-Request-Id. The format is [A-Za-z0-9._:-]{1,128}. The gw-ingress- prefix is not allowed. Example: chat-20261118-001. Used for correlation, not as an execution deduplication token.
   * 
   * This parameter is required.
   * 
   * @example
   * chat-20261118-001
   */
  requestId?: string;
  /**
   * @remarks
   * Required. The session ID created by the customer, matching [A-Za-z0-9._:-]{1,512}, such as conversation-001. Reused when continuing the conversation in the same session, keeping the same identity and historyOwner. No default value. It is different from the business user identifier, order number, or service instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * conversation-001
   */
  sessionId?: string;
  /**
   * @remarks
   * Optional object. If omitted, the user identity remains anonymous. It does not become required simply because user mapping is configured. Explicit user values are validated against credential binding/delegation rules. Other fields are optional context.
   */
  userInfo?: ChatRequestCommunicationUserInfo;
  static names(): { [key: string]: string } {
    return {
      appId: 'appId',
      appScene: 'appScene',
      historyOwner: 'historyOwner',
      requestId: 'requestId',
      sessionId: 'sessionId',
      userInfo: 'userInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appId: 'string',
      appScene: 'string',
      historyOwner: 'string',
      requestId: 'string',
      sessionId: 'string',
      userInfo: ChatRequestCommunicationUserInfo,
    };
  }

  validate() {
    if(this.userInfo && typeof (this.userInfo as any).validate === 'function') {
      (this.userInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ChatRequestDataMessages extends $dara.Model {
  /**
   * @remarks
   * Required. For text, you can directly pass a string, or use a content block with type=text and fill in text. When image input is enabled, use a content block with type=image_url and fill in imageUrl. Image references can be non-empty strings or objects containing only url, with the value being an HTTPS image URL accessible by the service or a complete Base64 Data URL. Compatible with type=image and the identically named image field. For each block, fill in only the type and the corresponding content field. assistant history only accepts text. If you have confirmed that the agent in use has file input enabled, provide the file URL according to the integration conventions of that agent. For image examples, see Appendix A.
   * 
   * This parameter is required.
   * 
   * @example
   * Hello, please introduce today\"s tech news
   */
  content?: any;
  /**
   * @remarks
   * Required. Only user or assistant, case-sensitive. Both hosting modes end with the user message for the current turn. system, tool, unknown roles, or two consecutive user messages are not accepted. assistant can only be text history.
   * 
   * This parameter is required.
   * 
   * @example
   * user
   */
  role?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      role: 'role',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'any',
      role: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ChatRequestData extends $dara.Model {
  /**
   * @remarks
   * Required non-empty array. For GATEWAY, exactly one user message for the current turn per round. For CLIENT, zero to multiple complete pairs of user/assistant history, followed by the user message for the current turn. The number of history messages is limited by the tenant policy. Each message can only have role and content.
   * 
   * This parameter is required.
   */
  messages?: ChatRequestDataMessages[];
  static names(): { [key: string]: string } {
    return {
      messages: 'messages',
    };
  }

  static types(): { [key: string]: any } {
    return {
      messages: { 'type': 'array', 'itemType': ChatRequestDataMessages },
    };
  }

  validate() {
    if(Array.isArray(this.messages)) {
      $dara.Model.validateArray(this.messages);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ChatRequestParams extends $dara.Model {
  /**
   * @remarks
   * Optional. Use the exact string debug_level=DEBUG1 to request joint debugging and diagnostics. When public diagnostic results are generated, they can be read in data.debug. Fields are allowed to be missing.
   * 
   * @example
   * debug_level=DEBUG1
   */
  debug?: any;
  /**
   * @remarks
   * Optional string. The exact string true requests deep thinking, while the string false or omission uses normal routing. The JSON boolean value true does not enable deep thinking in the hub. Deep thinking also requires the corresponding capability to be enabled.
   * 
   * @example
   * true
   */
  deepthink?: string;
  /**
   * @remarks
   * Optional string. Selects the agent to use for the current turn, which must be an exact match for the authorization scope. Cannot be null, empty, or contain leading or trailing whitespace characters. Returns 403 DIRECT_AGENT_FORBIDDEN if lacking authorization. Medical Q&A with authorization uses med_qa, and learning Q&A uses study_qa. If omitted, the service default processing method is used.
   * 
   * @example
   * med_qa
   */
  directAgent?: string;
  /**
   * @remarks
   * Optional boolean value. Controls text-image mixed layout output when enabled by the selected agent. The gateway retains and passes it down. Default behavior and supported card types are subject to the agent contract, and no unified default is assumed. Public messages and cards are still parsed according to mimeType/metaData.
   * 
   * @example
   * true
   */
  enableTextImageMixed?: boolean;
  /**
   * @remarks
   * Optional. Support, range, default, and combination constraints are determined by the selected agent. The gateway does not fabricate a unified default.
   * 
   * @example
   * 1024
   */
  maxTokens?: number;
  /**
   * @remarks
   * Optional JSON boolean value. true requests the gateway to read the business response aloud, requiring HTTP audio resources to be enabled and the response to contain readable text. false or omission does not request additional speech. JSON responses may contain audioFrames, and SSE may have separate audio events.
   * 
   * @example
   * false
   */
  outputAudio?: boolean;
  /**
   * @remarks
   * Optional JSON boolean value. false returns a single complete JSON, and true returns SSE. If omitted, SSE is used if the actual back-to-origin Accept contains text/event-stream or X-DashScope-SSE is enable; otherwise, JSON is used. Strings, numbers, and null are all invalid. It is recommended to pass the value explicitly.
   * 
   * @example
   * false
   */
  responseStreaming?: boolean;
  /**
   * @remarks
   * Optional. Support, range, default, and combination constraints are determined by the selected agent. The gateway does not fabricate a unified default.
   * 
   * @example
   * 0.7
   */
  temperature?: number;
  /**
   * @remarks
   * Optional. Support, range, default, and combination constraints are determined by the selected agent. The gateway does not fabricate a unified default.
   * 
   * @example
   * 0.8
   */
  topP?: number;
  static names(): { [key: string]: string } {
    return {
      debug: 'debug',
      deepthink: 'deepthink',
      directAgent: 'directAgent',
      enableTextImageMixed: 'enableTextImageMixed',
      maxTokens: 'maxTokens',
      outputAudio: 'outputAudio',
      responseStreaming: 'responseStreaming',
      temperature: 'temperature',
      topP: 'topP',
    };
  }

  static types(): { [key: string]: any } {
    return {
      debug: 'any',
      deepthink: 'string',
      directAgent: 'string',
      enableTextImageMixed: 'boolean',
      maxTokens: 'number',
      outputAudio: 'boolean',
      responseStreaming: 'boolean',
      temperature: 'number',
      topP: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ChatRequest extends $dara.Model {
  /**
   * @remarks
   * Required object. Carries the business request ID, customer session, and history ownership. The business application or user identity is provided according to credential binding or delegation rules. It is not a container for POP system UIDs.
   * 
   * This parameter is required.
   */
  communication?: ChatRequestCommunication;
  /**
   * @remarks
   * Required object. Only messages is accepted. No default value.
   * 
   * This parameter is required.
   */
  data?: ChatRequestData;
  /**
   * @remarks
   * Optional business parameter object, cannot be null. responseStreaming selects the response format, and historyOwner is filled in communication. Agent extensions forward JSON values and are used only after explicit agreement with the selected agent. Extension types, allowed values, default values, and combination constraints are subject to the integration conventions of the selected agent.
   */
  params?: ChatRequestParams;
  static names(): { [key: string]: string } {
    return {
      communication: 'communication',
      data: 'data',
      params: 'params',
    };
  }

  static types(): { [key: string]: any } {
    return {
      communication: ChatRequestCommunication,
      data: ChatRequestData,
      params: ChatRequestParams,
    };
  }

  validate() {
    if(this.communication && typeof (this.communication as any).validate === 'function') {
      (this.communication as any).validate();
    }
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    if(this.params && typeof (this.params as any).validate === 'function') {
      (this.params as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

