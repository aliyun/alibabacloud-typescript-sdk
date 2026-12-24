// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class MedicalAgentChatRequestCommunicationUserInfo extends $dara.Model {
  /**
   * @remarks
   * The device ID on the customer side.
   * 
   * @example
   * device-001
   */
  deviceId?: string;
  /**
   * @remarks
   * The business user ID in the customer application.
   * 
   * @example
   * user-001
   */
  userId?: string;
  /**
   * @remarks
   * The user IP address declared by the customer.
   * 
   * @example
   * 192.0.2.10
   */
  userIp?: string;
  /**
   * @remarks
   * The username on the customer side.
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
   * The business application ID, such as my-app. This parameter is required for standard OpenAPI calls. You can omit it only when the service provider has configured a fixed application binding and allows omission. The value must comply with the binding and authorization. This value is not issued by the activation API.
   * 
   * @example
   * my-app
   */
  appId?: string;
  /**
   * @remarks
   * The optional business scenario tag.
   * 
   * @example
   * medical-qa
   */
  appScene?: string;
  /**
   * @remarks
   * Required for each request. Valid values: CLIENT and GATEWAY. When using medical_report, we recommend using a new sessionId and specifying CLIENT to pass only the current question and PDF. For follow-up conversations in med_qa, the history owner must remain unchanged.
   * 
   * This parameter is required.
   * 
   * @example
   * GATEWAY
   */
  historyOwner?: string;
  /**
   * @remarks
   * The business request ID for each request. The value must match the regular expression [A-Za-z0-9._-]{1,128} and cannot start with gw-ingress-. If X-Request-Id is also passed, it must be consistent with the body. For troubleshooting, refer to the x-acs-request-id response header.
   * 
   * This parameter is required.
   * 
   * @example
   * med-agent-text-001
   */
  requestId?: string;
  /**
   * @remarks
   * The session ID. The value must match the regular expression [A-Za-z0-9._-]{1,128}. For follow-up conversations, keep the account, application, user ID (communication.userInfo.userId), and session ID consistent. For anonymous calls, assign different session IDs to different end users.
   * 
   * This parameter is required.
   * 
   * @example
   * med-agent-text-001-session
   */
  sessionId?: string;
  /**
   * @remarks
   * The business user and device information provided by the customer.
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
   * The text or image-text content block. For medical Q&A, you can pass text or image-text content blocks. For report interpretation, you must pass an array of content blocks that includes both non-empty text and at least one file_url. Images are not supported.
   * 
   * This parameter is required.
   * 
   * @example
   * What does the hemoglobin item in the physical examination report mean?
   */
  content?: any;
  /**
   * @remarks
   * The sender of the message.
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
   * The list of messages arranged in conversation order.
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
   * The deep thinking switch. The value is a string.
   * 
   * @example
   * false
   */
  deepthink?: string;
  /**
   * @remarks
   * Required. The type of medical service. Set to med_qa for medical Q&A, and medical_report for single-turn PDF health report interpretation.
   * 
   * This parameter is required.
   * 
   * @example
   * med_qa
   */
  directAgent?: string;
  /**
   * @remarks
   * The HTTP audio output switch.
   */
  outputAudio?: boolean;
  /**
   * @remarks
   * Specifies whether to return an SSE stream. A value of true selects SSE, and false selects complete JSON. Explicit values take precedence. If omitted, you can select SSE by using the Accept: text/event-stream header. We recommend that you explicitly specify this parameter.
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
   * The correlation ID, session ID, and application identity information for the current request.
   * 
   * This parameter is required.
   */
  communication?: MedicalAgentChatRequestCommunication;
  /**
   * @remarks
   * The business data that carries the messages for the current request.
   * 
   * This parameter is required.
   */
  data?: MedicalAgentChatRequestData;
  /**
   * @remarks
   * The medical service parameters.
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

