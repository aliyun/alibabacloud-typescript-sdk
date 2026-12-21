// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class MedicalAgentChatRequestCommunicationUserInfo extends $dara.Model {
  /**
   * @remarks
   * Optional string. The value can be up to 256 UTF-16 code units in length. For media requests, the value must be non-empty and cannot contain control characters.
   * 
   * @example
   * device-001
   */
  deviceId?: string;
  /**
   * @remarks
   * Optional. The value must be a non-empty string up to 256 UTF-16 code units in length. It cannot contain leading or trailing whitespace characters or control characters.
   * 
   * @example
   * user-001
   */
  userId?: string;
  /**
   * @remarks
   * Optional string. If omitted, no default value is added.
   * 
   * @example
   * 192.0.2.10
   */
  userIp?: string;
  /**
   * @remarks
   * Optional string. If omitted, no default value is added.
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

export class MedicalAgentChatRequestCommunication extends $dara.Model {
  /**
   * @remarks
   * Conditionally required. You can omit this parameter if the credential is bound to a fixed application. If you specify this parameter, the value must match the bound value. This parameter is required if the credential is not bound to an application. If the credential restricts available applications, specify an authorized application ID. Otherwise, you can customize the name. The value must be a non-empty string up to 256 UTF-16 code units in length. It cannot contain leading or trailing whitespace characters or control characters.
   * 
   * @example
   * my-app
   */
  appId?: string;
  /**
   * @remarks
   * Optional string. If omitted, no default value is added and the parameter is passed as is. It is not used for authentication.
   * 
   * @example
   * medical-qa
   */
  appScene?: string;
  /**
   * @remarks
   * Required. GATEWAY indicates that the service manages the history. CLIENT indicates that you provide the history. Ensure session persistence by keeping the value consistent within the same session.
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
   * med-agent-text-001
   */
  requestId?: string;
  /**
   * @remarks
   * Required. Generate the value for the first call and reuse it for subsequent calls in the same session. The value must be 1 to 128 characters in length and can contain only letters, digits, periods, underscores, and hyphens. Colons are not allowed.
   * 
   * This parameter is required.
   * 
   * @example
   * med-agent-text-001-session
   */
  sessionId?: string;
  /**
   * @remarks
   * Optional object. If omitted, the user identity remains anonymous. If explicitly provided, it is validated against the credential rules.
   */
  userInfo?: MedicalAgentChatRequestCommunicationUserInfo;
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
      userInfo: MedicalAgentChatRequestCommunicationUserInfo,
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

export class MedicalAgentChatRequestDataMessages extends $dara.Model {
  /**
   * @remarks
   * Required. For medical Q&A, you can specify a text or image-text content block. For report interpretation, use an array and provide both a non-empty text block and a file block with type set to file_url. Specify the PDF URL in fileUrl.url.
   * 
   * This parameter is required.
   * 
   * @example
   * What does the hemoglobin item in the physical examination report mean?
   */
  content?: any;
  /**
   * @remarks
   * Required. Set to user for the current message. For historical messages, set to user or assistant in conversational order.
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

export class MedicalAgentChatRequestData extends $dara.Model {
  /**
   * @remarks
   * Required. Provide a non-empty array of messages in conversational order. Each item must include role and content. The last message must be the user message for the current turn.
   * 
   * This parameter is required.
   */
  messages?: MedicalAgentChatRequestDataMessages[];
  static names(): { [key: string]: string } {
    return {
      messages: 'messages',
    };
  }

  static types(): { [key: string]: any } {
    return {
      messages: { 'type': 'array', 'itemType': MedicalAgentChatRequestDataMessages },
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

export class MedicalAgentChatRequestParams extends $dara.Model {
  /**
   * @remarks
   * Optional. For medical Q&A that supports deep thinking, set to the string "true" to enable it or "false" to disable it.
   * 
   * @example
   * false
   */
  deepthink?: string;
  /**
   * @remarks
   * Required. Set to med_qa for medical Q&A. Set to medical_report for physical examination report interpretation. You must have activated this capability and submitted a text question and a PDF file in the current turn.
   * 
   * This parameter is required.
   * 
   * @example
   * med_qa
   */
  directAgent?: string;
  /**
   * @remarks
   * Optional. After you activate voice output, set to true to read the response aloud. Set to false or omit this parameter to skip audio requests.
   */
  outputAudio?: boolean;
  /**
   * @remarks
   * Explicitly specify a JSON Boolean value. Set to false to return a complete JSON response or true to return an SSE stream. If omitted, the service returns an SSE stream if the received Accept header includes text/event-stream or X-DashScope-SSE is set to enable. Otherwise, it returns a complete JSON response.
   * 
   * @example
   * false
   */
  responseStreaming?: boolean;
  static names(): { [key: string]: string } {
    return {
      deepthink: 'deepthink',
      directAgent: 'directAgent',
      outputAudio: 'outputAudio',
      responseStreaming: 'responseStreaming',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deepthink: 'string',
      directAgent: 'string',
      outputAudio: 'boolean',
      responseStreaming: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MedicalAgentChatRequest extends $dara.Model {
  /**
   * @remarks
   * Required. Specify requestId, sessionId, and historyOwner. If the credential is not bound to a fixed application, you must also specify appId.
   * 
   * This parameter is required.
   */
  communication?: MedicalAgentChatRequestCommunication;
  /**
   * @remarks
   * Required. Pass an object that contains messages.
   * 
   * This parameter is required.
   */
  data?: MedicalAgentChatRequestData;
  /**
   * @remarks
   * Required. Specify directAgent. Explicitly specify the Boolean value for responseStreaming.
   * 
   * This parameter is required.
   */
  params?: MedicalAgentChatRequestParams;
  static names(): { [key: string]: string } {
    return {
      communication: 'communication',
      data: 'data',
      params: 'params',
    };
  }

  static types(): { [key: string]: any } {
    return {
      communication: MedicalAgentChatRequestCommunication,
      data: MedicalAgentChatRequestData,
      params: MedicalAgentChatRequestParams,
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

