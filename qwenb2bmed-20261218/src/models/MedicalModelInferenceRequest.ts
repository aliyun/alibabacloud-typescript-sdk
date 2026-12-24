// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MedicalModelInferenceRequestCommunicationUserInfo extends $dara.Model {
  /**
   * @remarks
   * The customer-side device ID.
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
   * The customer-side username.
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

export class MedicalModelInferenceRequestCommunication extends $dara.Model {
  /**
   * @remarks
   * The business application ID, such as my-app, which is required for standard OpenAPI calls. You can omit this parameter only when the service provider has configured a fixed application binding and allows omission. The passed value must comply with the binding and authorization. This value is not issued by the activation API.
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
   * The conversation history owner. It must remain unchanged when continuing a conversation; switching it returns 409. If set to GATEWAY, except for the optional system message, only the current user message is passed, and the server manages and selects the most recent history based on the configuration. If set to CLIENT, the client submits the most recent complete Q&A pairs up to the current application configuration limit.
   * 
   * This parameter is required.
   * 
   * @example
   * GATEWAY
   */
  historyOwner?: string;
  /**
   * @remarks
   * The business request ID. Specify a new ID for each request. The value must match the regular expression [A-Za-z0-9._-]{1,128} and must not start with gw-ingress-. If the X-Request-Id header is also provided, it must match the value in the request body. For troubleshooting purposes, the x-acs-request-id response header is also returned.
   * 
   * This parameter is required.
   * 
   * @example
   * med-model-text-001
   */
  requestId?: string;
  /**
   * @remarks
   * The session ID. It must match [A-Za-z0-9._-]{1,128}. To continue a conversation, keep the account, application, user ID (communication.userInfo.userId), and session ID consistent. For anonymous calls, assign different session IDs to different end users.
   * 
   * This parameter is required.
   * 
   * @example
   * med-model-text-001-session
   */
  sessionId?: string;
  /**
   * @remarks
   * The business user and device information provided by the customer.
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
   * The text or image-text content block.
   * 
   * This parameter is required.
   * 
   * @example
   * What does the hemoglobin item in the physical examination report mean?
   */
  content?: any;
  /**
   * @remarks
   * The message sender. system indicates the system prompt, which is optional. You can pass at most one system message, which must be placed at the beginning and only supports non-empty plain text.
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
   * The list of messages arranged in conversation order.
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
   * Required. Select one activated model for each request. For Plus, specify `med_qwen4-vl-125`. For Flash, specify `qwen3-vl-32-fec7xzpvec`. The model name is case-sensitive and cannot contain leading or trailing whitespace. Do not specify `params.directAgent` at the same time.
   * 
   * This parameter is required.
   * 
   * @example
   * med_qwen4-vl-125
   */
  modelName?: string;
  /**
   * @remarks
   * Specifies whether to enable HTTP audio output.
   */
  outputAudio?: boolean;
  /**
   * @remarks
   * 可选，仅对本轮请求生效。对已出现的词元施加固定分值调整，不随出现次数累加；正值鼓励新内容，负值鼓励复用，0 为中性。服务端有效范围为 [-2, 2]，推荐值 0.0，越界值将被服务端忽略。
   * 
   * @example
   * 0.0
   */
  presencePenalty?: number;
  /**
   * @remarks
   * 可选，仅对本轮请求生效。控制思考强度，可能影响耗时和生成长度；仅在 Flash 开启思考时生效，单独传入不会开启思考。有效值为 low、medium、xhigh，推荐值 medium；high 等无效值将被服务端忽略。
   * 
   * @example
   * medium
   */
  reasoningEffort?: string;
  /**
   * @remarks
   * 可选，仅对本轮请求生效。按比例调整已出现词元的分数，1 无惩罚，大于 1 抑制重复，过高可能影响医学术语的必要复用。服务端有效范围为 (0, 2]，推荐值 1.02，越界值将被服务端忽略。
   * 
   * @example
   * 1.02
   */
  repetitionPenalty?: number;
  /**
   * @remarks
   * Specifies whether to return an SSE stream. A value of true selects SSE, and false selects a complete JSON object. Explicit values take precedence. If omitted, you can select SSE by using Accept: text/event-stream. We recommend that you explicitly specify this parameter.
   * 
   * @example
   * false
   */
  responseStreaming?: boolean;
  /**
   * @remarks
   * 可选，仅对本轮请求生效。控制采样随机性，越低越偏向高概率候选，仍可能产生不同回答。服务端有效范围为有限数且 >= 0，推荐值 0.1，越界值将被服务端忽略。
   * 
   * @example
   * 0.1
   */
  temperature?: number;
  /**
   * @remarks
   * 可选，仅对本轮请求生效。按概率从高到低保留累计概率达到阈值的候选词元，降低阈值会缩小候选范围。服务端有效范围为 (0, 1]，推荐值 0.9，越界值将被服务端忽略。
   * 
   * @example
   * 0.9
   */
  topP?: number;
  static names(): { [key: string]: string } {
    return {
      modelName: 'modelName',
      outputAudio: 'outputAudio',
      presencePenalty: 'presencePenalty',
      reasoningEffort: 'reasoningEffort',
      repetitionPenalty: 'repetitionPenalty',
      responseStreaming: 'responseStreaming',
      temperature: 'temperature',
      topP: 'topP',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modelName: 'string',
      outputAudio: 'boolean',
      presencePenalty: 'number',
      reasoningEffort: 'string',
      repetitionPenalty: 'number',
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

export class MedicalModelInferenceRequest extends $dara.Model {
  /**
   * @remarks
   * The correlation ID, session, and application identity information for this request.
   * 
   * This parameter is required.
   */
  communication?: MedicalModelInferenceRequestCommunication;
  /**
   * @remarks
   * The business data that carries the messages for this request.
   * 
   * This parameter is required.
   */
  data?: MedicalModelInferenceRequestData;
  /**
   * @remarks
   * The model inference parameters. Optional generation parameters are at the same level as `modelName`, use lower camel case, and take effect only for the current request. Example: `{"modelName":"med_qwen4-vl-125","temperature":0.1,"topP":0.9}`.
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

