// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MedicalModelInferenceRequestCommunicationUserInfo extends $dara.Model {
  /**
   * @remarks
   * 可选字符串，最多 256 个 UTF-16 代码单元；媒体请求实际填写时须非空白且不含控制字符。
   * 
   * @example
   * device-001
   */
  deviceId?: string;
  /**
   * @remarks
   * 可选，非空且最多 256 个 UTF-16 代码单元，首尾无空白且不含控制字符。
   * 
   * @example
   * user-001
   */
  userId?: string;
  /**
   * @remarks
   * 可选字符串，省略不补值。
   * 
   * @example
   * 192.0.2.10
   */
  userIp?: string;
  /**
   * @remarks
   * 可选字符串，省略不补值。
   * 
   * @example
   * 示例用户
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
   * 未绑定固定应用的凭据必填，传入您自定义的非空应用标识（如 my-app）；已配置固定应用绑定的凭据可省略，显式传入时须与绑定值一致。最多 256 个 UTF-16 代码单元，首尾无空白且不含控制字符。
   * 
   * @example
   * my-app
   */
  appId?: string;
  /**
   * @remarks
   * 可选字符串，省略不补值，原样传递；不作为鉴权身份。
   * 
   * @example
   * medical-qa
   */
  appScene?: string;
  /**
   * @remarks
   * 每轮必填 GATEWAY 或 CLIENT，区分大小写。GATEWAY 仅传本轮 user；CLIENT 按 user/assistant 成对携带历史并追加本轮 user。同一会话不可中途切换。
   * 
   * @example
   * GATEWAY
   */
  historyOwner?: string;
  /**
   * @remarks
   * 必填，与请求头 X-Request-Id 完全一致；允许 1 至 128 位字母、数字或 . _ : -，不得使用保留前缀 gw-ingress-。
   * 
   * @example
   * med-model-001
   */
  requestId?: string;
  /**
   * @remarks
   * 必填，客户创建的会话 ID，匹配 [A-Za-z0-9._:-]{1,512}。同一会话续聊复用并保持相同身份与 historyOwner。
   * 
   * @example
   * med-model-session-001
   */
  sessionId?: string;
  /**
   * @remarks
   * 可选对象，省略用户身份保持匿名；显式提供时按凭据规则校验。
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
   * 必填。文本可直接传字符串，也可使用 type=text 与 type=image_url 内容块数组（支持 HTTPS 图片 URL 或完整 Base64 Data URL）。
   * 
   * @example
   * 体检报告中的血红蛋白这一项是什么意思？
   */
  content?: any;
  /**
   * @remarks
   * 必填，仅 user 或 assistant，区分大小写；最后一条须为本轮 user，assistant 仅支持文本。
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
   * 必填非空数组。GATEWAY 仅传本轮一条 user；CLIENT 按 user/assistant 成对提供历史并追加本轮 user。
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
   * 必填字符串，选择已开通的医疗模型，区分大小写且首尾无空白；例如 med_qwen4-vl-125，具体可用模型名称以已开通授权为准。本接口不接受 params.directAgent。
   * 
   * @example
   * med_qwen4-vl-125
   */
  modelName?: string;
  /**
   * @remarks
   * 可选 JSON 布尔值。业务已开通 HTTP 音频输出时，true 请求合成音频，false 或省略不主动请求。
   */
  outputAudio?: boolean;
  /**
   * @remarks
   * 必填 JSON 布尔值：false 返回一次完整 JSON，true 返回 SSE 流式响应。即使设置了 Accept 或 X-DashScope-SSE，也必须显式传入本字段。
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
   * 必填对象，承载业务请求号、客户会话和历史归属；业务应用/用户身份按凭据规则提供。
   */
  communication?: MedicalModelInferenceRequestCommunication;
  /**
   * @remarks
   * 必填对象，仅接受 messages。
   */
  data?: MedicalModelInferenceRequestData;
  /**
   * @remarks
   * 必填对象，须显式包含布尔值 responseStreaming（false 返回完整 JSON，true 返回 SSE）；扩展参数按已开通服务约定填写。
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

