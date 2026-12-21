// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MedicalModelInferenceRequestCommunicationUserInfo extends $dara.Model {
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
   * SampleUser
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

export class MedicalModelInferenceRequestCommunication extends $dara.Model {
  /**
   * @remarks
   * Conditionally required. If the credential is bound to a fixed application, you can omit this parameter. If you specify this parameter, the value must be the same as the bound value. This parameter is required if the credential is not bound to an application. If the credential restricts available applications, specify an authorized application ID. Otherwise, you can specify a custom name. The value must be a non-empty string up to 256 UTF-16 code units in length. It cannot contain leading or trailing whitespace characters or control characters.
   * 
   * @example
   * my-app
   */
  appId?: string;
  /**
   * @remarks
   * Optional string. If omitted, no default value is added and the parameter is passed as is. This parameter is not used for authentication.
   * 
   * @example
   * medical-qa
   */
  appScene?: string;
  /**
   * @remarks
   * Required. GATEWAY indicates that the service manages the history. CLIENT indicates that you provide the history. To ensure session persistence, keep the value consistent within the same session.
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
   * med-model-text-001
   */
  requestId?: string;
  /**
   * @remarks
   * Required. Generate the value for the first call and reuse it for subsequent calls in the same session. The value must be 1 to 128 characters in length and can contain only letters, digits, periods, underscores, and hyphens. Colons are not allowed.
   * 
   * This parameter is required.
   * 
   * @example
   * med-model-text-001-session
   */
  sessionId?: string;
  /**
   * @remarks
   * Optional object. If omitted, the user identity remains anonymous. If explicitly provided, the value is verified based on the credential rules.
   */
  userInfo?: MedicalModelInferenceRequestCommunicationUserInfo;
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
      userInfo: MedicalModelInferenceRequestCommunicationUserInfo,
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

export class MedicalModelInferenceRequestDataMessages extends $dara.Model {
  /**
   * @remarks
   * Required. For initial debugging, you can pass non-empty text. Other content types must meet the authorization and format requirements of the selected service.
   * 
   * This parameter is required.
   * 
   * @example
   * What does the hemoglobin item in the physical examination report mean?
   */
  content?: any;
  /**
   * @remarks
   * Required. Set this parameter to user for the current message. For historical messages, set this parameter to user or assistant in conversation order.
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

export class MedicalModelInferenceRequestData extends $dara.Model {
  /**
   * @remarks
   * Required. Provide a non-empty array of messages in conversation order. Each item must contain role and content. The last message must be the user message for the current turn.
   * 
   * This parameter is required.
   */
  messages?: MedicalModelInferenceRequestDataMessages[];
  static names(): { [key: string]: string } {
    return {
      messages: 'messages',
    };
  }

  static types(): { [key: string]: any } {
    return {
      messages: { 'type': 'array', 'itemType': MedicalModelInferenceRequestDataMessages },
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

export class MedicalModelInferenceRequestParams extends $dara.Model {
  /**
   * @remarks
   * Required. Set this parameter to med_qwen4-vl-125 for Plus or qwen3-vl-32-fec7xzpvec for Flash. Select one activated model for each request. The value is case-sensitive and cannot contain leading or trailing whitespace characters.
   * 
   * This parameter is required.
   * 
   * @example
   * med_qwen4-vl-125
   */
  modelName?: string;
  /**
   * @remarks
   * Optional. After you enable voice output, set this parameter to the Boolean value true to read the response aloud. If you set this parameter to false or omit it, audio is not requested.
   */
  outputAudio?: boolean;
  /**
   * @remarks
   * We recommend that you explicitly specify a JSON Boolean value. A value of false returns a complete JSON object, and a value of true returns an SSE stream. If omitted, the service returns an SSE stream if the received Accept header contains text/event-stream or X-DashScope-SSE is set to enable. Otherwise, the service returns a complete JSON object.
   * 
   * @example
   * false
   */
  responseStreaming?: boolean;
  static names(): { [key: string]: string } {
    return {
      modelName: 'modelName',
      outputAudio: 'outputAudio',
      responseStreaming: 'responseStreaming',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modelName: 'string',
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

export class MedicalModelInferenceRequest extends $dara.Model {
  /**
   * @remarks
   * Required. Specify requestId, sessionId, and historyOwner. If the credential is not bound to a fixed application, you must also specify appId.
   * 
   * This parameter is required.
   */
  communication?: MedicalModelInferenceRequestCommunication;
  /**
   * @remarks
   * Required. Specify an object that contains messages.
   * 
   * This parameter is required.
   */
  data?: MedicalModelInferenceRequestData;
  /**
   * @remarks
   * Required. Specify modelName. We recommend that you explicitly specify the Boolean value for responseStreaming.
   * 
   * This parameter is required.
   */
  params?: MedicalModelInferenceRequestParams;
  static names(): { [key: string]: string } {
    return {
      communication: 'communication',
      data: 'data',
      params: 'params',
    };
  }

  static types(): { [key: string]: any } {
    return {
      communication: MedicalModelInferenceRequestCommunication,
      data: MedicalModelInferenceRequestData,
      params: MedicalModelInferenceRequestParams,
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

