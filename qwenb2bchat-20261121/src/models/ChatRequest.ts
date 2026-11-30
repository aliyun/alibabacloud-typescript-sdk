// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class ChatRequestCommunicationUserInfo extends $dara.Model {
  /**
   * @remarks
   * The optional string, up to 256 UTF-16 code units. Null is not accepted. Passing an empty string for plain text requests can pass gateway verification. If the current turn or history messages contain media, it must be a non-blank string without control characters when provided. Omit it when not in use. Example: device-001.
   * 
   * @example
   * device-001
   */
  deviceId?: string;
  /**
   * @remarks
   * This field can always be omitted. If omitted, the user remains anonymous and user memory is not enabled. It does not automatically become required when user mapping is configured. If explicitly provided, it is verified according to the user binding or delegation rules of the business credentials. It is not an Alibaba Cloud UID. It must be non-empty, up to 256 characters long, and contain no leading or trailing whitespace or control characters. Example: user-001.
   * 
   * @example
   * user-001
   */
  userId?: string;
  /**
   * @remarks
   * The optional string. If omitted, no value is added. It is the business user IP declared by the customer and is not used to replace the trusted source IP identified by the gateway. Empty strings are allowed, but null is not accepted. Example: 192.0.2.10.
   * 
   * @example
   * 192.0.2.10
   */
  userIp?: string;
  /**
   * @remarks
   * The optional string. If omitted, no value is added. Empty strings are allowed, but null is not accepted. Example: Sample User.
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
   * The conditionally required field, which depends on the application authorization of the business credentials. It can be omitted for fixed applications. If provided, it must match the bound value. In delegation scenarios, provide it according to the authorization. The identity value must be non-empty, up to 256 characters long, and contain no leading or trailing whitespace or control characters. Example: example-app.
   * 
   * @example
   * example-app
   */
  appId?: string;
  /**
   * @remarks
   * The optional string. If omitted, no value is added, and it is passed as is. Empty strings are allowed, but null or non-string values are not accepted. Example: customer-service. It is not used as a trusted authentication identity.
   * 
   * @example
   * customer-service
   */
  appScene?: string;
  /**
   * @remarks
   * The required field for each turn, which must be GATEWAY or CLIENT. It is case-sensitive and has no default value. For GATEWAY, pass only the `user` message for the current turn. For CLIENT, pass the paired `user` and `assistant` history and the `user` message for the current turn. It cannot be switched after the first determination; otherwise, a 409 error is returned. It can only be placed in communication.historyOwner, not at the top level or in params.
   * 
   * This parameter is required.
   * 
   * @example
   * GATEWAY
   */
  historyOwner?: string;
  /**
   * @remarks
   * The required field, which must be exactly the same as X-Request-Id. It must match the pattern [A-Za-z0-9._:-]{1,128} and must not use the gw-ingress- prefix. Example: chat-20261118-001. It is used for correlation and is not an execution deduplication token.
   * 
   * This parameter is required.
   * 
   * @example
   * chat-20261118-001
   */
  requestId?: string;
  /**
   * @remarks
   * The required field. The session ID created by the customer, which must match the pattern [A-Za-z0-9._:-]{1,512}. Example: conversation-001. Reuse it to continue the conversation in the same session, and keep the same identity and historyOwner. No default value. It is different from the business user ID, order number, or service instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * conversation-001
   */
  sessionId?: string;
  /**
   * @remarks
   * The optional object. If omitted, the user identity remains anonymous. It does not become required simply because user mapping is configured. Explicit user values are verified according to credential binding or delegation rules. Other fields are optional context.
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
   * The required field. For text, you can directly pass a string or use a content block with type=text and fill in the text field. When image input is enabled, use a content block with type=image_url and fill in the imageUrl field. Image references can be non-empty strings or objects containing only url. The value must be an HTTPS image URL accessible to the service or a complete Base64 data URL. The compatible type=image and the identically named image field are supported. For each block, fill in only the type and the corresponding content field. The `assistant` history only accepts text. If you have confirmed that the agent in use has the file input capability enabled, provide the file URL according to the integration conventions of the agent. For image examples, see Appendix A.
   * 
   * This parameter is required.
   * 
   * @example
   * Hello, please introduce today\"s technology news
   */
  content?: any;
  /**
   * @remarks
   * The required field, which can only be user or assistant. It is case-sensitive. Both hosting modes end with the `user` message for the current turn. system, tool, unknown roles, or two consecutive `user` messages are not accepted. The `assistant` history can only contain text.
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
   * The required non-empty array. For GATEWAY, there is exactly one `user` message for the current turn per round. For CLIENT, there are zero to multiple complete pairs of `user` and `assistant` history, followed by the `user` message for the current turn. The number of history entries is limited by the tenant policy. Each message can only have role and content.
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
   * The optional field. Use the exact string debug_level=DEBUG1 to request joint debugging diagnostics. When public diagnostic results are generated, they can be read in data.debug. Fields are allowed to be missing.
   * 
   * @example
   * debug_level=DEBUG1
   */
  debug?: any;
  /**
   * @remarks
   * The optional string. The exact string true requests deep thinking. The string false or omission uses normal routing. The JSON Boolean value true does not enable deep thinking in the hub. Deep thinking also requires the corresponding capability to be enabled.
   * 
   * @example
   * true
   */
  deepthink?: string;
  /**
   * @remarks
   * The optional string that selects the agent to use for the current turn. It must be an exact match for the authorization scope. It cannot be null, blank, or contain leading or trailing whitespace characters. If there is no authorization, a 403 DIRECT_AGENT_FORBIDDEN error is returned. Use med_qa for medical Q&A with authorization and study_qa for learning Q&A. If omitted, the default service processing method is used.
   * 
   * @example
   * med_qa
   */
  directAgent?: string;
  /**
   * @remarks
   * The optional Boolean value that controls text-and-image mixed output when enabled by the selected agent. The gateway retains and passes it down. The default behavior and supported card types are subject to the agent contract. Do not assume a unified default. Public messages and cards are still parsed according to mimeType and metaData.
   * 
   * @example
   * true
   */
  enableTextImageMixed?: boolean;
  /**
   * @remarks
   * The optional field. The support status, range, default value, and combination constraints are determined by the selected agent. The gateway does not fabricate a unified default.
   * 
   * @example
   * 1024
   */
  maxTokens?: number;
  /**
   * @remarks
   * The optional JSON Boolean value. true requests the gateway to read the business response aloud. The HTTP audio resource must be enabled, and the response must contain readable text. false or omission does not request additional speech. The JSON response may contain audioFrames, and SSE may have separate audio events.
   */
  outputAudio?: boolean;
  /**
   * @remarks
   * The optional JSON Boolean value. false returns a complete JSON response at once, and true returns SSE. If omitted, SSE is used if the actual back-to-origin Accept header includes text/event-stream or X-DashScope-SSE is enable. Otherwise, JSON is used. Strings, numbers, and null are all invalid. Explicitly passing a value is recommended.
   */
  responseStreaming?: boolean;
  /**
   * @remarks
   * The optional field. The support status, range, default value, and combination constraints are determined by the selected agent. The gateway does not fabricate a unified default.
   * 
   * @example
   * 0.7
   */
  temperature?: number;
  /**
   * @remarks
   * The optional field. The support status, range, default value, and combination constraints are determined by the selected agent. The gateway does not fabricate a unified default.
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
   * The required object that carries the business request ID, customer session, and history ownership. The business application or user identity is provided according to credential binding or delegation rules. It is not a container for POP system UIDs.
   * 
   * This parameter is required.
   */
  communication?: ChatRequestCommunication;
  /**
   * @remarks
   * The required object that only accepts messages. No default value.
   * 
   * This parameter is required.
   */
  data?: ChatRequestData;
  /**
   * @remarks
   * The optional business parameter object, which cannot be null. responseStreaming selects the response format, and historyOwner is filled in communication. Agent extensions forward JSON values and are used only when explicitly agreed upon by the selected agent. The extension types, allowed values, default values, and combination constraints are subject to the integration conventions of the selected agent.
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

