// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendAsyncChatMessageRequestContextItemsAnnotationFiles extends $dara.Model {
  /**
   * @remarks
   * The name of the attachment file.
   * 
   * @example
   * Supplementary notes.pdf
   */
  fileName?: string;
  /**
   * @remarks
   * The public access URL of the attachment. This parameter is optional.
   * 
   * @example
   * https://example.com/public/file
   */
  filePublicUrl?: string;
  /**
   * @remarks
   * The file record ID of the attachment. This parameter is required. It is used to verify the ownership of the attachment and provide it for session processing.
   * 
   * @example
   * exampleFileRecordId
   */
  fileRecordId?: string;
  /**
   * @remarks
   * The internal access URL of the attachment. This parameter is optional.
   * 
   * @example
   * https://example.com/file
   */
  fileUrl?: string;
  static names(): { [key: string]: string } {
    return {
      fileName: 'fileName',
      filePublicUrl: 'filePublicUrl',
      fileRecordId: 'fileRecordId',
      fileUrl: 'fileUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileName: 'string',
      filePublicUrl: 'string',
      fileRecordId: 'string',
      fileUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendAsyncChatMessageRequestContextItems extends $dara.Model {
  /**
   * @remarks
   * The annotation content entered by the user.
   * 
   * @example
   * Please verify the data for the East China region
   */
  annotation?: string;
  /**
   * @remarks
   * The list of attachments associated with the output annotation. This parameter is only applicable when type is set to output_annotation.
   * 
   * @example
   * []
   */
  annotationFiles?: SendAsyncChatMessageRequestContextItemsAnnotationFiles[];
  /**
   * @remarks
   * The content corresponding to the reference or annotation. For output_annotation, this parameter is optional, but annotationFiles must be provided.
   * 
   * @example
   * Sales revenue for this month
   */
  content?: string;
  /**
   * @remarks
   * The ID of the referenced or annotated output file.
   * 
   * @example
   * exampleFileId
   */
  fileId?: string;
  /**
   * @remarks
   * The name of the referenced or annotated output file.
   * 
   * @example
   * Sales Data.xlsx
   */
  fileName?: string;
  /**
   * @remarks
   * The type of the referenced or annotated output file.
   * 
   * @example
   * xlsx
   */
  fileType?: string;
  /**
   * @remarks
   * The ID of the referenced or annotated message.
   * 
   * @example
   * exampleMessageId
   */
  messageId?: string;
  /**
   * @remarks
   * The name of the sender of the referenced or annotated message.
   * 
   * @example
   * Sales Assistant
   */
  senderName?: string;
  /**
   * @remarks
   * The context type. Valid values: message_reference, message_selection, message_annotation, output_selection, and output_annotation.
   * 
   * @example
   * message_annotation
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      annotation: 'annotation',
      annotationFiles: 'annotationFiles',
      content: 'content',
      fileId: 'fileId',
      fileName: 'fileName',
      fileType: 'fileType',
      messageId: 'messageId',
      senderName: 'senderName',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      annotation: 'string',
      annotationFiles: { 'type': 'array', 'itemType': SendAsyncChatMessageRequestContextItemsAnnotationFiles },
      content: 'string',
      fileId: 'string',
      fileName: 'string',
      fileType: 'string',
      messageId: 'string',
      senderName: 'string',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.annotationFiles)) {
      $dara.Model.validateArray(this.annotationFiles);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendAsyncChatMessageRequestFiles extends $dara.Model {
  /**
   * @remarks
   * The file ID, which is returned by the uploadChatFile operation.
   * 
   * This parameter is required.
   * 
   * @example
   * exampleFileId
   */
  fileId?: string;
  /**
   * @remarks
   * The file type.
   * 
   * @example
   * text
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      fileId: 'fileId',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileId: 'string',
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

export class SendAsyncChatMessageRequestSegments extends $dara.Model {
  /**
   * @remarks
   * 业务动作 ID
   * 
   * @example
   * 208
   */
  actionId?: string;
  /**
   * @remarks
   * 技能或连接编码
   * 
   * @example
   * quickbi
   */
  code?: string;
  /**
   * @remarks
   * 多环境连接标识
   * 
   * @example
   * prod
   */
  connectionId?: string;
  /**
   * @remarks
   * The display content of the segment.
   * 
   * @example
   * Previous session
   */
  content?: string;
  /**
   * @remarks
   * 主对象所属图谱
   * 
   * @example
   * crm
   */
  graphName?: string;
  /**
   * @remarks
   * 是否为目录
   * 
   * @example
   * false
   */
  isDir?: boolean;
  /**
   * @remarks
   * The category of the mentioned object.
   * 
   * @example
   * conversations
   */
  mentionType?: string;
  /**
   * @remarks
   * The name of the referenced object.
   * 
   * @example
   * Previous session
   */
  name?: string;
  /**
   * @remarks
   * The ID of the referenced object.
   * 
   * @example
   * exampleObjectId
   */
  objectId?: string;
  /**
   * @remarks
   * The object type of the referenced object.
   * 
   * @example
   * conversation
   */
  objectType?: string;
  /**
   * @remarks
   * 动作发布版本
   * 
   * @example
   * 3
   */
  publishedVersion?: number;
  /**
   * @remarks
   * The session type.
   * 
   * @example
   * personal
   */
  sessionType?: string;
  /**
   * @remarks
   * The segment type.
   * 
   * @example
   * mention
   */
  type?: string;
  /**
   * @remarks
   * 指定产出版本
   * 
   * @example
   * v1
   */
  versionId?: string;
  static names(): { [key: string]: string } {
    return {
      actionId: 'actionId',
      code: 'code',
      connectionId: 'connectionId',
      content: 'content',
      graphName: 'graphName',
      isDir: 'isDir',
      mentionType: 'mentionType',
      name: 'name',
      objectId: 'objectId',
      objectType: 'objectType',
      publishedVersion: 'publishedVersion',
      sessionType: 'sessionType',
      type: 'type',
      versionId: 'versionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionId: 'string',
      code: 'string',
      connectionId: 'string',
      content: 'string',
      graphName: 'string',
      isDir: 'boolean',
      mentionType: 'string',
      name: 'string',
      objectId: 'string',
      objectType: 'string',
      publishedVersion: 'number',
      sessionType: 'string',
      type: 'string',
      versionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendAsyncChatMessageRequestTaskExecution extends $dara.Model {
  /**
   * @remarks
   * The billing ID.
   * 
   * @example
   * exampleBillingId
   */
  billingId?: string;
  /**
   * @remarks
   * Specifies whether to enable web search.
   * 
   * @example
   * true
   */
  enableWebSearch?: boolean;
  /**
   * @remarks
   * The execution record ID.
   * 
   * This parameter is required.
   * 
   * @example
   * exampleExecutionId
   */
  executionId?: string;
  /**
   * @remarks
   * The name of the digital employee.
   * 
   * @example
   * string_value
   */
  operatingObjectName?: string;
  /**
   * @remarks
   * The list of associated skill codes.
   * 
   * @example
   * ["code"]
   */
  skillCodes?: string[];
  /**
   * @remarks
   * The task ID.
   * 
   * This parameter is required.
   * 
   * @example
   * exampleTaskId
   */
  taskId?: string;
  /**
   * @remarks
   * The task name.
   * 
   * @example
   * string_value
   */
  taskName?: string;
  /**
   * @remarks
   * The task understanding content.
   * 
   * @example
   * string_value
   */
  taskUnderstand?: string;
  /**
   * @remarks
   * The ID of the tenant to which the task belongs.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  /**
   * @remarks
   * The ID of the user to which the task belongs.
   * 
   * @example
   * exampleUserId
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      billingId: 'billingId',
      enableWebSearch: 'enableWebSearch',
      executionId: 'executionId',
      operatingObjectName: 'operatingObjectName',
      skillCodes: 'skillCodes',
      taskId: 'taskId',
      taskName: 'taskName',
      taskUnderstand: 'taskUnderstand',
      tenantId: 'tenantId',
      userId: 'userId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      billingId: 'string',
      enableWebSearch: 'boolean',
      executionId: 'string',
      operatingObjectName: 'string',
      skillCodes: { 'type': 'array', 'itemType': 'string' },
      taskId: 'string',
      taskName: 'string',
      taskUnderstand: 'string',
      tenantId: 'string',
      userId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.skillCodes)) {
      $dara.Model.validateArray(this.skillCodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendAsyncChatMessageRequest extends $dara.Model {
  /**
   * @remarks
   * The platform application token issued by the console. If this parameter is provided, the operation is executed as the user specified by opsUserId or opsUserCode.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The preference for the auto tier. Valid values: none (default), performance (prioritizes effectiveness), and credit (prioritizes cost). If this parameter is not specified or is set to null, the session setting is inherited. An empty value resets the preference to none.
   * 
   * @example
   * credit
   */
  autoPreference?: string;
  /**
   * @remarks
   * The body of the user message.
   * 
   * This parameter is required.
   * 
   * @example
   * Sample content
   */
  content?: string;
  /**
   * @remarks
   * The message type. Valid values: Text and Markdown.
   * 
   * @example
   * Text
   */
  contentType?: string;
  /**
   * @remarks
   * The references and annotations for the current turn.
   * 
   * @example
   * []
   */
  contextItems?: SendAsyncChatMessageRequestContextItems[];
  /**
   * @remarks
   * The list of digital employee names. For compatibility with the legacy format, a single string can also be passed.
   * 
   * @example
   * ["pcitc-magent"]
   */
  digitalEmployeeName?: string[];
  /**
   * @remarks
   * **[Deprecated]** Use workMode=direct instead. If this parameter is set to true, winnexo_chat is retained and the request is processed in direct mode at the request level.
   * 
   * @example
   * false
   */
  directChat?: boolean;
  /**
   * @remarks
   * The maximum number of historical turns referenced in the current turn for the direct mode. The value must be an integer ranging from 0 to 100. Default value: 0. Invalid values fall back to the original single-turn path. This parameter is ignored in non-direct modes.
   * 
   * @example
   * 1
   */
  directMaxHistoryRounds?: any;
  /**
   * @remarks
   * Specifies whether to enable web search. Default value: false. In task execution scenarios where taskExecution is provided, the task configuration takes precedence.
   * 
   * @example
   * false
   */
  enableWebSearch?: boolean;
  /**
   * @remarks
   * The list of file references. Each item is an object, and the fileId parameter is required. The file ID is returned by the uploadChatFile operation.
   */
  files?: SendAsyncChatMessageRequestFiles[];
  /**
   * @remarks
   * The language for the current turn. Valid values: zh-CN and en-US. This parameter is used for API error messages and passed through to CodeAgent. If this parameter is omitted, the current language behavior is retained and the user settings are not modified.
   * 
   * @example
   * en-US
   */
  locale?: string;
  /**
   * @remarks
   * The Model Context Protocol (MCP) credential parameters used for the current chat turn. The keys are case-sensitive placeholder names, and the values are strings. After the asynchronous receipt is returned, the backend continues to use the values of the current turn. You must pass these parameters again for the next turn in the same session.
   * 
   * @example
   * {"Finance-Auth":"mcp-demo-value-20261207"}
   */
  mcpCredentialParameters?: { [key: string]: string };
  /**
   * @remarks
   * The model tier. Valid values: quick, standard, flagship, auto, or other currently available model names. The value is case-insensitive. If this parameter is not provided, the session setting is inherited. For a new session, the default value is standard.
   * 
   * @example
   * quick
   */
  model?: string;
  /**
   * @remarks
   * The proxy user identifier, which corresponds to the identifier configured in the application credentials, such as winnexo_uid, source_uid, or a user attribute code. You must provide either opsUserId or opsUserCode. If both are provided, opsUserId takes precedence.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The proxy user identifier, which corresponds to the identifier configured in the application credentials, such as winnexo_uid, source_uid, or a user attribute code. You must provide either opsUserId or opsUserCode. If both are provided, opsUserId takes precedence.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * Specifies whether to reuse the most recent session under the digital employee when sessionId is not provided, which is typically used in CLI scenarios. Default value: false. If this parameter is set to false, a new session is created.
   * 
   * @example
   * false
   */
  reuseLastSession?: boolean;
  /**
   * @remarks
   * The structured segments in the message, such as session or object mentions.
   * 
   * @example
   * []
   */
  segments?: SendAsyncChatMessageRequestSegments[];
  /**
   * @remarks
   * The session ID. If this parameter is not provided, a new session is created.
   * 
   * @example
   * exampleSessionId
   */
  sessionId?: string;
  /**
   * @remarks
   * Specifies whether to use streaming generation. This API always generates backend content in streaming mode and writes it to the message stream. The value of this parameter does not change the response structure.
   * 
   * @example
   * true
   */
  stream?: boolean;
  /**
   * @remarks
   * The task execution metadata returned by the executeScheduledTask operation. If this parameter is provided, the request is processed through the task execution pipeline.
   */
  taskExecution?: SendAsyncChatMessageRequestTaskExecution;
  /**
   * @remarks
   * The tenant ID. This is a common parameter. If this parameter is not specified, the default tenant of the caller is used.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  /**
   * @remarks
   * Specifies whether to explicitly override the thinking mode for the current turn. If this parameter is not provided for the auto tier, the decision model determines the behavior. If this parameter is not provided for a fixed tier, the personal settings are used. The final behavior is subject to the model capabilities and tenant switches.
   * 
   * @example
   * true
   */
  thinkingEnabled?: boolean;
  /**
   * @remarks
   * The thinking intensity explicitly overridden for the current turn. If this parameter is not provided for the auto tier, the decision model determines the behavior. If this parameter is not provided for a fixed tier, the personal settings are used. The final behavior is subject to the model capabilities and tenant switches.
   * 
   * @example
   * high
   */
  thinkingLevel?: string;
  /**
   * @remarks
   * The session work mode. Valid values: ask (quick Q&A), work (deep work, default), and direct (direct connection mode, which does not start the sandbox, uses independent direct history controlled by directMaxHistoryRounds, and is equivalent to directChat=true). The ask and work modes are session-level. By default, continued chats inherit the session mode. To switch modes, create a new session or fork the current one. In multi-digital-employee or task execution scenarios, if ask is provided, it takes effect as work. If directChat is set to true, this parameter is ignored.
   * 
   * @example
   * work
   */
  workMode?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      autoPreference: 'autoPreference',
      content: 'content',
      contentType: 'contentType',
      contextItems: 'contextItems',
      digitalEmployeeName: 'digitalEmployeeName',
      directChat: 'directChat',
      directMaxHistoryRounds: 'directMaxHistoryRounds',
      enableWebSearch: 'enableWebSearch',
      files: 'files',
      locale: 'locale',
      mcpCredentialParameters: 'mcpCredentialParameters',
      model: 'model',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      reuseLastSession: 'reuseLastSession',
      segments: 'segments',
      sessionId: 'sessionId',
      stream: 'stream',
      taskExecution: 'taskExecution',
      tenantId: 'tenantId',
      thinkingEnabled: 'thinkingEnabled',
      thinkingLevel: 'thinkingLevel',
      workMode: 'workMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      autoPreference: 'string',
      content: 'string',
      contentType: 'string',
      contextItems: { 'type': 'array', 'itemType': SendAsyncChatMessageRequestContextItems },
      digitalEmployeeName: { 'type': 'array', 'itemType': 'string' },
      directChat: 'boolean',
      directMaxHistoryRounds: 'any',
      enableWebSearch: 'boolean',
      files: { 'type': 'array', 'itemType': SendAsyncChatMessageRequestFiles },
      locale: 'string',
      mcpCredentialParameters: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      model: 'string',
      opsUserCode: 'string',
      opsUserId: 'string',
      reuseLastSession: 'boolean',
      segments: { 'type': 'array', 'itemType': SendAsyncChatMessageRequestSegments },
      sessionId: 'string',
      stream: 'boolean',
      taskExecution: SendAsyncChatMessageRequestTaskExecution,
      tenantId: 'string',
      thinkingEnabled: 'boolean',
      thinkingLevel: 'string',
      workMode: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.contextItems)) {
      $dara.Model.validateArray(this.contextItems);
    }
    if(Array.isArray(this.digitalEmployeeName)) {
      $dara.Model.validateArray(this.digitalEmployeeName);
    }
    if(Array.isArray(this.files)) {
      $dara.Model.validateArray(this.files);
    }
    if(this.mcpCredentialParameters) {
      $dara.Model.validateMap(this.mcpCredentialParameters);
    }
    if(Array.isArray(this.segments)) {
      $dara.Model.validateArray(this.segments);
    }
    if(this.taskExecution && typeof (this.taskExecution as any).validate === 'function') {
      (this.taskExecution as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

