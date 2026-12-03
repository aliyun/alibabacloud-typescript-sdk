// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitSessionRunInputRequestKnowledgeRefs extends $dara.Model {
  /**
   * @remarks
   * 相对于知识库根目录的路径。
   * 
   * @example
   * regression/login
   */
  directoryPath?: string;
  /**
   * @remarks
   * 文件 ID。
   * 
   * @example
   * e558484f-2726-5c7c-8d7f-917dec4c80eb
   */
  fileId?: string;
  /**
   * @remarks
   * 知识库 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * bb8ffd40-5fad-5833-872b-13cd89778b3e
   */
  knowledgeBaseId?: string;
  static names(): { [key: string]: string } {
    return {
      directoryPath: 'DirectoryPath',
      fileId: 'FileId',
      knowledgeBaseId: 'KnowledgeBaseId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      directoryPath: 'string',
      fileId: 'string',
      knowledgeBaseId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitSessionRunInputRequestMessage extends $dara.Model {
  /**
   * @remarks
   * 用户的非空白补充内容，最多 200000 个字符，并受当前部署输入上限约束。
   * 
   * This parameter is required.
   * 
   * @example
   * 验证登录是否成功
   */
  text?: string;
  static names(): { [key: string]: string } {
    return {
      text: 'Text',
    };
  }

  static types(): { [key: string]: any } {
    return {
      text: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitSessionRunInputRequest extends $dara.Model {
  /**
   * @remarks
   * 每条新补充使用新的不透明字符串，1–160 字符，首尾无空白。同一次补充重试时沿用原值，支持 msg-UUID。含 U+0000–U+001F、U+007F 控制字符或会触发脱敏的凭证内容时返回 InvalidParameter。
   * 
   * This parameter is required.
   * 
   * @example
   * msg-9f151528-79cc-48d6-9ea3-004fb2437235
   */
  inputId?: string;
  /**
   * @remarks
   * 最多 10 项。每项传 KnowledgeBaseId，另从 FileId 或 DirectoryPath 中恰选一项。
   */
  knowledgeRefs?: SubmitSessionRunInputRequestKnowledgeRefs[];
  /**
   * @remarks
   * 本次补充消息，只传用户输入的 Text。
   * 
   * This parameter is required.
   */
  message?: SubmitSessionRunInputRequestMessage;
  /**
   * @remarks
   * 调用方为一轮生成并保存的 UUID。按该轮查询、取消或重试时复用。
   * 
   * This parameter is required.
   * 
   * @example
   * 51c15571-98e4-432f-879a-b9a6dd7af590
   */
  runId?: string;
  /**
   * @remarks
   * CreateSession 返回的 Data.SessionId。
   * 
   * This parameter is required.
   * 
   * @example
   * 65b027f1-b896-4ca8-aabb-0c97be3592df
   */
  sessionId?: string;
  /**
   * @remarks
   * 从授权工作空间配置或 ListWorkspaces 取得的 UUID。
   * 
   * This parameter is required.
   * 
   * @example
   * 10508330-906a-4b02-94e8-665fe94085a1
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      inputId: 'InputId',
      knowledgeRefs: 'KnowledgeRefs',
      message: 'Message',
      runId: 'RunId',
      sessionId: 'SessionId',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      inputId: 'string',
      knowledgeRefs: { 'type': 'array', 'itemType': SubmitSessionRunInputRequestKnowledgeRefs },
      message: SubmitSessionRunInputRequestMessage,
      runId: 'string',
      sessionId: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.knowledgeRefs)) {
      $dara.Model.validateArray(this.knowledgeRefs);
    }
    if(this.message && typeof (this.message as any).validate === 'function') {
      (this.message as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

