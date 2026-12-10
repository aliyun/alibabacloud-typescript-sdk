// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StartSessionRunRequestMessage extends $dara.Model {
  /**
   * @remarks
   * 可选用户消息 UUID。省略时根据 SessionId 和 RunId 稳定派生。原样重试时保留原选择。
   * 
   * @example
   * 7a048d11-7db9-51e0-ae5d-2014369051d6
   */
  messageId?: string;
  /**
   * @remarks
   * 用户的非空白问题，长度为 1–200000 个 UTF-16 码元。超长时返回 InvalidText。
   * 
   * This parameter is required.
   * 
   * @example
   * 验证登录是否成功
   */
  text?: string;
  static names(): { [key: string]: string } {
    return {
      messageId: 'MessageId',
      text: 'Text',
    };
  }

  static types(): { [key: string]: any } {
    return {
      messageId: 'string',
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

export class StartSessionRunRequestResourcesAttachments extends $dara.Model {
  /**
   * @remarks
   * 上传 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * 62911584-31ea-5300-a449-e1d87f2cb843
   */
  uploadId?: string;
  /**
   * @remarks
   * 用量。
   * 
   * This parameter is required.
   * 
   * @example
   * test_input
   */
  usage?: string;
  static names(): { [key: string]: string } {
    return {
      uploadId: 'UploadId',
      usage: 'Usage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      uploadId: 'string',
      usage: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class StartSessionRunRequestResourcesKnowledgeRefs extends $dara.Model {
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

export class StartSessionRunRequestResourcesTestObjectRefsSelectionFeatureRevisions extends $dara.Model {
  /**
   * @remarks
   * 每个 FeatureRevisions 条目必填。填写要校验修订号的功能点 ID。
   * 
   * @example
   * 124f1851-aa33-5046-9089-7cbf1149338e
   */
  featureId?: string;
  /**
   * @remarks
   * 每个 FeatureRevisions 条目必填。填写预期的功能点修订号。
   * 
   * @example
   * 3
   */
  revision?: number;
  static names(): { [key: string]: string } {
    return {
      featureId: 'FeatureId',
      revision: 'Revision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      featureId: 'string',
      revision: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class StartSessionRunRequestResourcesTestObjectRefsSelection extends $dara.Model {
  /**
   * @remarks
   * Mode 为 features 时使用。传入所选功能点的 ID 列表。
   */
  featureIds?: string[];
  featureRevisions?: StartSessionRunRequestResourcesTestObjectRefsSelectionFeatureRevisions[];
  /**
   * @remarks
   * 提交 Selection 时必填。modules 按模块选择，features 按功能点选择。
   * 
   * @example
   * modules
   */
  mode?: string;
  /**
   * @remarks
   * Mode 为 modules 时使用。传入所选模块的 ID 列表。
   */
  moduleIds?: string[];
  static names(): { [key: string]: string } {
    return {
      featureIds: 'FeatureIds',
      featureRevisions: 'FeatureRevisions',
      mode: 'Mode',
      moduleIds: 'ModuleIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      featureIds: { 'type': 'array', 'itemType': 'string' },
      featureRevisions: { 'type': 'array', 'itemType': StartSessionRunRequestResourcesTestObjectRefsSelectionFeatureRevisions },
      mode: 'string',
      moduleIds: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.featureIds)) {
      $dara.Model.validateArray(this.featureIds);
    }
    if(Array.isArray(this.featureRevisions)) {
      $dara.Model.validateArray(this.featureRevisions);
    }
    if(Array.isArray(this.moduleIds)) {
      $dara.Model.validateArray(this.moduleIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class StartSessionRunRequestResourcesTestObjectRefs extends $dara.Model {
  /**
   * @remarks
   * 引用内容的摘要，用于核对所引用的版本。
   * 
   * @example
   * b852c87ce9332466257a5514f3955783ab51372e707a6da8026cd14e8c865d9c
   */
  digest?: string;
  /**
   * @remarks
   * 所引用资源的标识，须与引用类型匹配。
   * 
   * This parameter is required.
   * 
   * @example
   * 124f1851-aa33-5046-9089-7cbf1149338e
   */
  id?: string;
  /**
   * @remarks
   * 测试对象所属类型，用于区分 Web 应用、服务、智能体或技能。
   * 
   * This parameter is required.
   * 
   * @example
   * web_app
   */
  objectType?: string;
  /**
   * @remarks
   * 测试对象引用类型。current_object 表示当前对象，agent_snapshot 表示指定版本的智能体快照。
   * 
   * This parameter is required.
   * 
   * @example
   * current_object
   */
  refType?: string;
  /**
   * @remarks
   * 修订版本。
   * 
   * @example
   * 1
   */
  revision?: number;
  /**
   * @remarks
   * 为当前对象的新消息选择模块（含子模块）或功能，可提交预期功能修订。服务在受理时固定范围，执行仍需授权。
   */
  selection?: StartSessionRunRequestResourcesTestObjectRefsSelection;
  static names(): { [key: string]: string } {
    return {
      digest: 'Digest',
      id: 'Id',
      objectType: 'ObjectType',
      refType: 'RefType',
      revision: 'Revision',
      selection: 'Selection',
    };
  }

  static types(): { [key: string]: any } {
    return {
      digest: 'string',
      id: 'string',
      objectType: 'string',
      refType: 'string',
      revision: 'number',
      selection: StartSessionRunRequestResourcesTestObjectRefsSelection,
    };
  }

  validate() {
    if(this.selection && typeof (this.selection as any).validate === 'function') {
      (this.selection as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class StartSessionRunRequestResources extends $dara.Model {
  /**
   * @remarks
   * 引用已完成上传的文件。临时测试输入使用 CHAT_ATTACHMENT 返回的 UploadId 和 Usage=test_input。
   */
  attachments?: StartSessionRunRequestResourcesAttachments[];
  /**
   * @remarks
   * 最多 10 项。每项传 KnowledgeBaseId，另从 FileId 或 DirectoryPath 中恰选一项。
   */
  knowledgeRefs?: StartSessionRunRequestResourcesKnowledgeRefs[];
  /**
   * @remarks
   * 从测试对象查询取得。current_object 仅引用当前对象。agent_snapshot 使用 ObjectType=agent，并携带对应 Revision 和 Digest。
   */
  testObjectRefs?: StartSessionRunRequestResourcesTestObjectRefs[];
  static names(): { [key: string]: string } {
    return {
      attachments: 'Attachments',
      knowledgeRefs: 'KnowledgeRefs',
      testObjectRefs: 'TestObjectRefs',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attachments: { 'type': 'array', 'itemType': StartSessionRunRequestResourcesAttachments },
      knowledgeRefs: { 'type': 'array', 'itemType': StartSessionRunRequestResourcesKnowledgeRefs },
      testObjectRefs: { 'type': 'array', 'itemType': StartSessionRunRequestResourcesTestObjectRefs },
    };
  }

  validate() {
    if(Array.isArray(this.attachments)) {
      $dara.Model.validateArray(this.attachments);
    }
    if(Array.isArray(this.knowledgeRefs)) {
      $dara.Model.validateArray(this.knowledgeRefs);
    }
    if(Array.isArray(this.testObjectRefs)) {
      $dara.Model.validateArray(this.testObjectRefs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class StartSessionRunRequestResumeTargetTaskRef extends $dara.Model {
  /**
   * @remarks
   * 业务任务 ID。
   * 
   * @example
   * 63921e09-38ec-515f-b50f-7c914f1f10e0
   */
  businessTaskId?: string;
  /**
   * @remarks
   * 所引用资源的标识，须与引用类型匹配。
   * 
   * This parameter is required.
   * 
   * @example
   * 124f1851-aa33-5046-9089-7cbf1149338e
   */
  id?: string;
  /**
   * @remarks
   * 会话 ID。
   * 
   * @example
   * b2a5b118-684c-513f-80c0-5265081790a8
   */
  sessionId?: string;
  /**
   * @remarks
   * 类型。
   * 
   * This parameter is required.
   * 
   * @example
   * conversation_task
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      businessTaskId: 'BusinessTaskId',
      id: 'Id',
      sessionId: 'SessionId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessTaskId: 'string',
      id: 'string',
      sessionId: 'string',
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

export class StartSessionRunRequestResume extends $dara.Model {
  /**
   * @remarks
   * 复制当前 PendingInterrupt.InterruptId。
   * 
   * This parameter is required.
   * 
   * @example
   * 13d81395-d3b1-5966-828e-a579284fe723
   */
  interruptId?: string;
  /**
   * @remarks
   * 用户按当前 AnswerSchema 提供的答案。保留任意 JSON 键和值。
   */
  payload?: { [key: string]: any };
  /**
   * @remarks
   * resolved 时须传符合 AnswerSchema 的 Payload。cancelled 时省略 Payload。
   * 
   * This parameter is required.
   * 
   * @example
   * resolved
   */
  status?: string;
  /**
   * @remarks
   * 原样复制 PendingInterrupt.TargetTaskRef，包括其 SessionId（若有）。
   * 
   * This parameter is required.
   */
  targetTaskRef?: StartSessionRunRequestResumeTargetTaskRef;
  static names(): { [key: string]: string } {
    return {
      interruptId: 'InterruptId',
      payload: 'Payload',
      status: 'Status',
      targetTaskRef: 'TargetTaskRef',
    };
  }

  static types(): { [key: string]: any } {
    return {
      interruptId: 'string',
      payload: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      status: 'string',
      targetTaskRef: StartSessionRunRequestResumeTargetTaskRef,
    };
  }

  validate() {
    if(this.payload) {
      $dara.Model.validateMap(this.payload);
    }
    if(this.targetTaskRef && typeof (this.targetTaskRef as any).validate === 'function') {
      (this.targetTaskRef as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class StartSessionRunRequest extends $dara.Model {
  /**
   * @remarks
   * 与 Resume 恰选一项，携带用户本轮的新问题。
   */
  message?: StartSessionRunRequestMessage;
  /**
   * @remarks
   * 本轮使用的工作空间资源引用，可省略。已解析的文档或图片使用 KnowledgeRefs。
   */
  resources?: StartSessionRunRequestResources;
  /**
   * @remarks
   * 与 Message 恰选一项，依据 GetSession 或 STATE_SNAPSHOT 的 PendingInterrupt 回复，使用新的 RunId。
   */
  resume?: StartSessionRunRequestResume;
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
      message: 'Message',
      resources: 'Resources',
      resume: 'Resume',
      runId: 'RunId',
      sessionId: 'SessionId',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      message: StartSessionRunRequestMessage,
      resources: StartSessionRunRequestResources,
      resume: StartSessionRunRequestResume,
      runId: 'string',
      sessionId: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.message && typeof (this.message as any).validate === 'function') {
      (this.message as any).validate();
    }
    if(this.resources && typeof (this.resources as any).validate === 'function') {
      (this.resources as any).validate();
    }
    if(this.resume && typeof (this.resume as any).validate === 'function') {
      (this.resume as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

