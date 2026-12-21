// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class ChatRequestCommunicationUserInfo extends $dara.Model {
  /**
   * @remarks
   * Optional string. The value can contain up to 256 UTF-16 code units. Null is not accepted. Passing an empty string for plain text requests can pass gateway validation. If the current or historical messages contain media, the value must be a non-blank string without control characters when provided. Omit this parameter if it is not used. Example: device-001.
   * 
   * @example
   * device-001
   */
  deviceId?: string;
  /**
   * @remarks
   * You can always omit this parameter. If omitted, the user remains anonymous and user memory is disabled. This parameter is not automatically required even if user mapping is configured. If explicitly provided, the value is validated based on the user binding and delegation rules of the business credential. This is not an Alibaba Cloud UID. The value must be a non-empty string of up to 256 characters and cannot contain leading or trailing whitespace characters or control characters. Example: user-001.
   * 
   * @example
   * user-001
   */
  userId?: string;
  /**
   * @remarks
   * Optional string. If omitted, no default value is added. This is the business user IP address declared by the customer and is not used to replace the trusted source IP address identified by the gateway. Empty strings are allowed, but null is not accepted. Example: 192.0.2.10.
   * 
   * @example
   * 192.0.2.10
   */
  userIp?: string;
  /**
   * @remarks
   * Optional string. If omitted, no default value is added. Empty strings are allowed, but null is not accepted. Example: Sample user.
   * 
   * @example
   * Sample user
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
   * Conditionally required. You can omit this parameter if the credential is bound to a fixed application. If you specify this parameter, the value must match the bound value. This parameter is required if no application is bound. If the credential restricts available applications, specify an authorized application ID. Otherwise, you can customize the name. The value must be a non-empty string of up to 256 UTF-16 code units. It cannot contain leading or trailing whitespace characters or control characters.
   * 
   * @example
   * my-app
   */
  appId?: string;
  /**
   * @remarks
   * Optional string. If omitted, no default value is added and the parameter is passed as is. Empty strings are allowed, but null or non-string values are not accepted. Example: customer-service. This parameter is not used as a trusted authentication identity.
   * 
   * @example
   * customer-service
   */
  appScene?: string;
  /**
   * @remarks
   * Required. GATEWAY indicates that the service manages the history. CLIENT indicates that you provide the history. Ensure session persistence by keeping this value consistent within the same session.
   * 
   * This parameter is required.
   * 
   * @example
   * GATEWAY
   */
  historyOwner?: string;
  /**
   * @remarks
   * Required. Use the same value as the X-Request-Id request header. The value must be 1 to 128 characters in length and can contain only letters, digits, periods, underscores, and hyphens. Colons are not allowed. The value cannot start with gw-ingress-.
   * 
   * This parameter is required.
   * 
   * @example
   * chat-example-001
   */
  requestId?: string;
  /**
   * @remarks
   * Required. Generate the value for the first call and reuse it for subsequent calls in the same session. The value must be 1 to 128 characters in length and can contain only letters, digits, periods, underscores, and hyphens. Colons are not allowed.
   * 
   * This parameter is required.
   * 
   * @example
   * chat-session-001
   */
  sessionId?: string;
  /**
   * @remarks
   * Optional object. If omitted, the user identity remains anonymous. This parameter is not automatically required even if user mapping is configured. Explicit user values are validated based on the credential binding and delegation rules. Other fields are optional context.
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
   * Required. For text, you can pass a string directly or use a content block with type=text and fill in the text field. If image input is activated, use a content block with type=image_url and fill in the imageUrl field. Image references can be non-empty strings or objects containing only the url field. The value must be an HTTPS image URL accessible by the service or a complete Base64 data URL. The type=image and the image field with the same name are compatible. For each block, specify only the type and the corresponding content field. The assistant history accepts only text. If file input is activated for the agent in use, provide the file URL according to the integration conventions of the agent. For image examples, see Appendix A.
   * 
   * This parameter is required.
   * 
   * @example
   * Hello, please tell me about today\"s tech news
   */
  content?: any;
  /**
   * @remarks
   * Required. The value can only be user or assistant and is case-sensitive. Both hosting modes must end with the user message for the current turn. Values such as system, tool, unknown roles, or two consecutive user messages are not accepted. The assistant role can only contain text history.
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
   * Required non-empty array. For GATEWAY, pass only the user message for the current turn. For CLIENT, you can pass paired user and assistant historical messages first, followed by the user message for the current turn.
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
   * Optional. Use the exact string debug_level=DEBUG1 to request debugging and diagnostics. When public diagnostics results are generated, you can read them in data.debug. Fields can be omitted.
   * 
   * @example
   * debug_level=DEBUG1
   */
  debug?: any;
  /**
   * @remarks
   * Optional. Use the string true or false. For standard conversations, we recommend that you use the Boolean parameter enableThinking. If both are passed, enableThinking takes precedence.
   * 
   * @example
   * true
   */
  deepthink?: string;
  /**
   * @remarks
   * Omit this field for standard conversations. If authorized, you can set this parameter to study_qa to specify the study agent. If you are not authorized, an HTTP 403 error and PERMISSION_ERROR are returned. To directly call medical services, use MedicalAgentChat of Qwen Health.
   * 
   * @example
   * study_qa
   */
  directAgent?: string;
  /**
   * @remarks
   * Optional Boolean value. Controls mixed text and image output when enabled by the selected agent. The gateway retains and passes down this parameter. The default behavior and supported card types follow the agent contract, and no unified default is assumed. Public messages and cards are still parsed based on mimeType and metaData.
   * 
   * @example
   * true
   */
  enableTextImageMixed?: boolean;
  /**
   * @remarks
   * Optional. The support status, range, default value, and combination constraints are determined by the selected agent. The gateway does not fabricate a unified default value.
   * 
   * @example
   * 1024
   */
  maxTokens?: number;
  /**
   * @remarks
   * Optional. If voice output is activated, set this parameter to true to read the answer aloud. Set this parameter to false or omit it to disable audio output.
   * 
   * @example
   * false
   */
  outputAudio?: boolean;
  /**
   * @remarks
   * Explicitly specify a JSON Boolean value. Set this parameter to false to return a full JSON response, or true to return an SSE stream. If omitted, the service returns an SSE stream if the received Accept header includes text/event-stream or X-DashScope-SSE is set to enable. Otherwise, a full JSON response is returned.
   * 
   * @example
   * false
   */
  responseStreaming?: boolean;
  /**
   * @remarks
   * Optional. The support status, range, default value, and combination constraints are determined by the selected agent. The gateway does not fabricate a unified default value.
   * 
   * @example
   * 0.7
   */
  temperature?: number;
  /**
   * @remarks
   * Optional. The support status, range, default value, and combination constraints are determined by the selected agent. The gateway does not fabricate a unified default value.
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
   * Required. Specify requestId, sessionId, and historyOwner. If a fixed application is not bound, you must also specify appId.
   * 
   * This parameter is required.
   */
  communication?: ChatRequestCommunication;
  /**
   * @remarks
   * Required object. Only messages are accepted. No default value is provided.
   * 
   * This parameter is required.
   */
  data?: ChatRequestData;
  /**
   * @remarks
   * Optional. Explicitly specify the Boolean value for responseStreaming. enableThinking controls deep thinking. For standard conversations in the Professional Edition, you can omit medQa and studyQa. The system selects medical Q&A or study tutoring based on the question. Set the corresponding switch to false to disable the capability. Specifying a study agent requires additional authorization.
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

