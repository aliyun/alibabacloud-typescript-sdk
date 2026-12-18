// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MedicalAgentChatResponseBodyAudioFrames extends $dara.Model {
  /**
   * @remarks
   * 音频失败帧（type 为 error）的错误码，与该帧 error.code 一致。正常音频帧不返回此字段。
   * 
   * @example
   * SERVER_ERROR
   */
  code?: string;
  /**
   * @remarks
   * 音频帧的 Base64 数据。末帧的值可以为空字符串。
   * 
   * @example
   * AAEC
   */
  data?: string;
  /**
   * @remarks
   * true 表示本路音频的最后一帧。
   */
  last?: boolean;
  /**
   * @remarks
   * 音频处理失败时按实际错误返回。
   * 
   * @example
   * 音频生成失败
   */
  message?: string;
  /**
   * @remarks
   * 业务请求关联号
   * 
   * @example
   * med-agent-text-001
   */
  requestId?: string;
  /**
   * @remarks
   * audio 表示音频，error 表示处理失败。
   * 
   * @example
   * audio
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      last: 'last',
      message: 'message',
      requestId: 'requestId',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: 'string',
      last: 'boolean',
      message: 'string',
      requestId: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MedicalAgentChatResponseBodyCommunication extends $dara.Model {
  /**
   * @remarks
   * 存在时与业务请求 ID 相同
   * 
   * @example
   * med-agent-text-001
   */
  requestId?: string;
  /**
   * @remarks
   * 业务响应帧标识。一次完整 JSON 聚合时可为 0。SSE 按事件到达顺序处理，responseId 无需连续。
   * 
   * @example
   * 1
   */
  responseId?: number;
  /**
   * @remarks
   * 会话 ID
   * 
   * @example
   * med-agent-text-001-session
   */
  sessionId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      responseId: 'responseId',
      sessionId: 'sessionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      responseId: 'number',
      sessionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MedicalAgentChatResponseBodyDataExtraInfoInputResources extends $dara.Model {
  /**
   * @remarks
   * 原请求本轮 content 数组的索引，从 0 开始。文本块也占用索引。
   * 
   * @example
   * 1
   */
  contentIndex?: number;
  /**
   * @remarks
   * 上游提供时返回资源文件名。
   * 
   * @example
   * report.png
   */
  fileName?: string;
  /**
   * @remarks
   * 返回的输入资源标识，存在时可用于在业务记录中引用该资源。
   * 
   * @example
   * ws_123
   */
  resourceId?: string;
  /**
   * @remarks
   * 资源类型，例如图片引用。
   * 
   * @example
   * image
   */
  type?: string;
  /**
   * @remarks
   * 返回的资源访问地址。客户端按实际返回值使用。
   * 
   * @example
   * https://example.com/report.png
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      contentIndex: 'contentIndex',
      fileName: 'fileName',
      resourceId: 'resourceId',
      type: 'type',
      url: 'url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentIndex: 'number',
      fileName: 'string',
      resourceId: 'string',
      type: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MedicalAgentChatResponseBodyDataExtraInfo extends $dara.Model {
  /**
   * @remarks
   * 可选的资源信息数组，通过 contentIndex 与请求中的内容块对应。未返回资源信息时可省略。
   */
  inputResources?: MedicalAgentChatResponseBodyDataExtraInfoInputResources[];
  static names(): { [key: string]: string } {
    return {
      inputResources: 'inputResources',
    };
  }

  static types(): { [key: string]: any } {
    return {
      inputResources: { 'type': 'array', 'itemType': MedicalAgentChatResponseBodyDataExtraInfoInputResources },
    };
  }

  validate() {
    if(Array.isArray(this.inputResources)) {
      $dara.Model.validateArray(this.inputResources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MedicalAgentChatResponseBodyDataMessagesMetaDataMultiLoad extends $dara.Model {
  /**
   * @remarks
   * 可选，结构随卡片类型变化。图文卡片可含资源列表。
   * 
   * @example
   * {"list":[{"image_url":"https://example.com/image.jpg","image_width":"800","image_height":"600"}]}
   */
  content?: any;
  /**
   * @remarks
   * 与正文中的卡片引用关联。相同标识代表同一卡片。
   * 
   * @example
   * image_waterfall_1
   */
  sourceSeq?: string;
  /**
   * @remarks
   * 按类型选择卡片展示组件。
   * 
   * @example
   * image_waterfall
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      sourceSeq: 'sourceSeq',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'any',
      sourceSeq: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MedicalAgentChatResponseBodyDataMessagesMetaData extends $dara.Model {
  /**
   * @remarks
   * 状态栏进度消息可返回的标题。
   * 
   * @example
   * 问题分析中
   */
  barTitle?: string;
  /**
   * @remarks
   * 结构由元数据类型决定。bar_thinking 可含 body、status；bar_ref_source_inline 可含 query_list、docs、status。检索词与资料数组可能为空，资料对象字段随来源变化。
   * 
   * @example
   * {"body":"正在分析用户的问题。","status":"processing"}
   */
  content?: any;
  /**
   * @remarks
   * 正文卡片列表，可为空或省略。正文中的 [(sourceSeq)] 与相同 sourceSeq 的卡片关联，卡片 type 和 content 按实际返回解析，不把普通资料列表自行当作卡片。
   */
  multiLoad?: MedicalAgentChatResponseBodyDataMessagesMetaDataMultiLoad[];
  /**
   * @remarks
   * 用于关联同一进度模块或正文卡片的可选标识，按实际值匹配状态更新。
   * 
   * @example
   * bar_thinking_1
   */
  sourceSeq?: string;
  /**
   * @remarks
   * 用于区分进度模块，例如实际返回的 bar_thinking 或 bar_ref_source_inline；不保证每轮都有这些模块。
   * 
   * @example
   * bar_thinking
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      barTitle: 'barTitle',
      content: 'content',
      multiLoad: 'multiLoad',
      sourceSeq: 'sourceSeq',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      barTitle: 'string',
      content: 'any',
      multiLoad: { 'type': 'array', 'itemType': MedicalAgentChatResponseBodyDataMessagesMetaDataMultiLoad },
      sourceSeq: 'string',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.multiLoad)) {
      $dara.Model.validateArray(this.multiLoad);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MedicalAgentChatResponseBodyDataMessages extends $dara.Model {
  /**
   * @remarks
   * 消息正文，具体结构随 mimeType 变化。流式快照可能包含到当前为止的完整正文，收到新快照时更新原内容，避免重复拼接。
   * 
   * @example
   * 血红蛋白用于携带氧气。解读报告时可结合报告上的参考范围。
   */
  content?: any;
  /**
   * @remarks
   * 可选的医疗进度或正文卡片信息，按所在消息的 mimeType 与实际返回类型解析。只需要正文时可忽略展示字段。
   */
  metaData?: MedicalAgentChatResponseBodyDataMessagesMetaData;
  /**
   * @remarks
   * 该消息的内容类型，用于选择解析和展示方式。multi_load/iframe 表示正文；遇到应用不支持的类型，可跳过该消息。
   * 
   * @example
   * multi_load/iframe
   */
  mimeType?: string;
  /**
   * @remarks
   * 当前消息的处理状态。complete 表示这条消息已完成；流式请求是否结束以 SSE 结束事件为准。
   * 
   * @example
   * complete
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      metaData: 'metaData',
      mimeType: 'mimeType',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'any',
      metaData: MedicalAgentChatResponseBodyDataMessagesMetaData,
      mimeType: 'string',
      status: 'string',
    };
  }

  validate() {
    if(this.metaData && typeof (this.metaData as any).validate === 'function') {
      (this.metaData as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MedicalAgentChatResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 可选业务调试信息，可为任意 JSON 值（含 null）。是否返回、返回时机和内容按实际执行结果，不保证每轮或结束事件必有；不用于判断业务完成。
   * 
   * @example
   * null
   */
  debug?: any;
  /**
   * @remarks
   * 响应的可选补充信息。使用图片等资源时可读取 inputResources 中返回的对应资源信息。
   */
  extraInfo?: MedicalAgentChatResponseBodyDataExtraInfo;
  /**
   * @remarks
   * 当前响应中的消息列表。读取消息的 mimeType、status 和 content。完整正文可通过 mimeType=multi_load/iframe 且 status=complete 的消息取得。
   */
  messages?: MedicalAgentChatResponseBodyDataMessages[];
  static names(): { [key: string]: string } {
    return {
      debug: 'debug',
      extraInfo: 'extraInfo',
      messages: 'messages',
    };
  }

  static types(): { [key: string]: any } {
    return {
      debug: 'any',
      extraInfo: MedicalAgentChatResponseBodyDataExtraInfo,
      messages: { 'type': 'array', 'itemType': MedicalAgentChatResponseBodyDataMessages },
    };
  }

  validate() {
    if(this.extraInfo && typeof (this.extraInfo as any).validate === 'function') {
      (this.extraInfo as any).validate();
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

export class MedicalAgentChatResponseBodyError extends $dara.Model {
  /**
   * @remarks
   * 服务返回字符串错误码。AUTHENTICATION_ERROR 表示鉴权失败，INVALID_REQUEST_ERROR 表示请求或会话状态无效，PERMISSION_ERROR 表示权限不足，QUOTA_EXCEED_ERROR 表示触及限额，SERVER_ERROR 表示服务异常。请按 code 判断，勿匹配 message 文案。
   * 
   * @example
   * INVALID_REQUEST_ERROR
   */
  code?: any;
  /**
   * @remarks
   * 业务错误的说明文本。
   * 
   * @example
   * 请求参数无效
   */
  message?: string;
  /**
   * @remarks
   * 失败调用的业务请求关联号，用于定位问题。
   * 
   * @example
   * med-agent-text-001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'any',
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MedicalAgentChatResponseBody extends $dara.Model {
  /**
   * @remarks
   * 可选的聚合音频帧列表。若返回音频，正常帧可含 type=audio、Base64 字符串 data 和布尔值 last，正常末帧的 data 可为空字符串。失败帧可含 type=error、code、requestId、last 和可选 message。各帧字段依类型而定。
   */
  audioFrames?: MedicalAgentChatResponseBodyAudioFrames[];
  /**
   * @remarks
   * 关联原请求及会话的标识。
   */
  communication?: MedicalAgentChatResponseBodyCommunication;
  /**
   * @remarks
   * 本次应答的业务数据，正文位于 messages。
   */
  data?: MedicalAgentChatResponseBodyData;
  /**
   * @remarks
   * 业务调用失败时返回。先检查 HTTP 状态和 error 对象。SSE 已开始时，HTTP 状态可保持 200，收到 event:error 即按失败处理。
   */
  error?: MedicalAgentChatResponseBodyError;
  /**
   * @remarks
   * 可选业务请求关联号；POP 请求号见 x-acs-request-id
   * 
   * @example
   * med-agent-text-001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      audioFrames: 'audioFrames',
      communication: 'communication',
      data: 'data',
      error: 'error',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      audioFrames: { 'type': 'array', 'itemType': MedicalAgentChatResponseBodyAudioFrames },
      communication: MedicalAgentChatResponseBodyCommunication,
      data: MedicalAgentChatResponseBodyData,
      error: MedicalAgentChatResponseBodyError,
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.audioFrames)) {
      $dara.Model.validateArray(this.audioFrames);
    }
    if(this.communication && typeof (this.communication as any).validate === 'function') {
      (this.communication as any).validate();
    }
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    if(this.error && typeof (this.error as any).validate === 'function') {
      (this.error as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

