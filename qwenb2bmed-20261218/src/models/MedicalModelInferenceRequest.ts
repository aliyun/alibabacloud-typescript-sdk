// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MedicalModelInferenceRequestUserInfo extends $dara.Model {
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

export class MedicalModelInferenceRequestMessages extends $dara.Model {
  /**
   * @remarks
   * 必填。首次调试可传非空文本，其他内容类型须符合所选服务的授权和格式要求。
   * 
   * This parameter is required.
   * 
   * @example
   * 体检报告中的血红蛋白这一项是什么意思？
   */
  content?: any;
  /**
   * @remarks
   * 必填。本轮消息填 user，历史消息按对话顺序填写 user 或 assistant。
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

export class MedicalModelInferenceRequest extends $dara.Model {
  /**
   * @remarks
   * 条件必填。凭据已绑定固定应用时可省略，填写时须与绑定值一致。未绑定时必填。若凭据限制了可用应用，请填写已获授权的应用标识，否则可自行命名。使用非空字符串，最长 256 个 UTF-16 代码单元，首尾不能有空白字符，不能含控制字符。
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
   * 必填。GATEWAY 表示服务管理历史，CLIENT 表示您自行提供历史。同一会话保持一致。
   * 
   * This parameter is required.
   * 
   * @example
   * GATEWAY
   */
  historyOwner?: string;
  /**
   * @remarks
   * 必填。与请求头 X-Request-Id 使用同一个值。限 1–128 位英文字母、数字、点、下划线和连字符，不含冒号。不能以 gw-ingress- 开头。
   * 
   * This parameter is required.
   * 
   * @example
   * med-model-text-001
   */
  requestId?: string;
  /**
   * @remarks
   * 必填。首次调用自行生成，同一会话续聊时复用。限 1–128 位英文字母、数字、点、下划线和连字符，不含冒号。
   * 
   * This parameter is required.
   * 
   * @example
   * med-model-text-001-session
   */
  sessionId?: string;
  /**
   * @remarks
   * 可选对象，省略用户身份保持匿名；显式提供时按凭据规则校验。
   */
  userInfo?: MedicalModelInferenceRequestUserInfo;
  /**
   * @remarks
   * 必填。按对话顺序提供非空消息数组，每项包含 role 和 content，最后一条为本轮 user 消息。
   * 
   * This parameter is required.
   */
  messages?: MedicalModelInferenceRequestMessages[];
  /**
   * @remarks
   * 必填。Plus 填 med_qwen4-vl-125，Flash 填 qwen3-vl-32-fec7xzpvec。每次请求选择一个已开通的模型。取值区分大小写，首尾不能有空白字符。
   * 
   * This parameter is required.
   * 
   * @example
   * med_qwen4-vl-125
   */
  modelName?: string;
  /**
   * @remarks
   * 可选。开通语音输出后，传布尔值 true 朗读回答。传 false 或省略时不请求音频。
   */
  outputAudio?: boolean;
  /**
   * @remarks
   * 建议显式填写 JSON 布尔值。false 返回完整 JSON，true 返回 SSE。省略时，若服务收到的 Accept 包含 text/event-stream 或 X-DashScope-SSE 为 enable，则返回 SSE，否则返回完整 JSON。
   * 
   * @example
   * false
   */
  responseStreaming?: boolean;
  static names(): { [key: string]: string } {
    return {
      appId: 'appId',
      appScene: 'appScene',
      historyOwner: 'historyOwner',
      requestId: 'requestId',
      sessionId: 'sessionId',
      userInfo: 'userInfo',
      messages: 'messages',
      modelName: 'modelName',
      outputAudio: 'outputAudio',
      responseStreaming: 'responseStreaming',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appId: 'string',
      appScene: 'string',
      historyOwner: 'string',
      requestId: 'string',
      sessionId: 'string',
      userInfo: MedicalModelInferenceRequestUserInfo,
      messages: { 'type': 'array', 'itemType': MedicalModelInferenceRequestMessages },
      modelName: 'string',
      outputAudio: 'boolean',
      responseStreaming: 'boolean',
    };
  }

  validate() {
    if(this.userInfo && typeof (this.userInfo as any).validate === 'function') {
      (this.userInfo as any).validate();
    }
    if(Array.isArray(this.messages)) {
      $dara.Model.validateArray(this.messages);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

