// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CompleteProtectedOriginalUploadResponseBodyDataChunkConfigurationPreprocessRules extends $dara.Model {
  /**
   * @remarks
   * 是否在解析时删除 URL 和邮箱地址。
   * 
   * @example
   * false
   */
  removeUrlsAndEmails?: boolean;
  /**
   * @remarks
   * 是否将连续空格、换行、制表符替换为单个空格。
   * 
   * @example
   * true
   */
  replaceConsecutiveWhitespace?: boolean;
  static names(): { [key: string]: string } {
    return {
      removeUrlsAndEmails: 'removeUrlsAndEmails',
      replaceConsecutiveWhitespace: 'replaceConsecutiveWhitespace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      removeUrlsAndEmails: 'boolean',
      replaceConsecutiveWhitespace: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CompleteProtectedOriginalUploadResponseBodyDataChunkConfiguration extends $dara.Model {
  /**
   * @remarks
   * BY_HEADING 下必填且范围为 1 至 6。小于等于此级数的标题均作为边界；更深标题保留在正文，超长节按段落或句子回退，无标题文档退化为智能切分。其他策略忽略，由后端按策略校验。
   * 
   * @example
   * 2
   */
  headingLevel?: number;
  /**
   * @remarks
   * 1 至 6000 字符，沿用 EB 的字符长度口径，不是 Token 数；省略使用服务端默认值。
   * 
   * @example
   * 512
   */
  maxChunkSize?: number;
  /**
   * @remarks
   * 仅 BY_LENGTH 生效，单位为字符，缺省为 0；有效值须大于等于 0 且小于有效 maxChunkSize，重叠后仍不超过最大分块长度。其他策略忽略，由后端按策略校验。
   * 
   * @example
   * 40
   */
  overlapSize?: number;
  /**
   * @remarks
   * 切分前的文本预处理规则。
   */
  preprocessRules?: CompleteProtectedOriginalUploadResponseBodyDataChunkConfigurationPreprocessRules;
  /**
   * @remarks
   * BY_SEPARATOR 下必填且非空，按字面字符串整体匹配，不使用正则；其他策略忽略。
   * 
   * @example
   * \n\n
   */
  separator?: string;
  /**
   * @remarks
   * 返回已保存的分块策略。AUTO 为自动分块，BY_SEPARATOR 为分隔符分块；BY_LENGTH 和 BY_HEADING 仅为历史配置兼容返回，新建或更新配置时一期仅接受 AUTO 和 BY_SEPARATOR。
   * 
   * This parameter is required.
   * 
   * @example
   * AUTO
   */
  strategy?: string;
  static names(): { [key: string]: string } {
    return {
      headingLevel: 'headingLevel',
      maxChunkSize: 'maxChunkSize',
      overlapSize: 'overlapSize',
      preprocessRules: 'preprocessRules',
      separator: 'separator',
      strategy: 'strategy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      headingLevel: 'number',
      maxChunkSize: 'number',
      overlapSize: 'number',
      preprocessRules: CompleteProtectedOriginalUploadResponseBodyDataChunkConfigurationPreprocessRules,
      separator: 'string',
      strategy: 'string',
    };
  }

  validate() {
    if(this.preprocessRules && typeof (this.preprocessRules as any).validate === 'function') {
      (this.preprocessRules as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CompleteProtectedOriginalUploadResponseBodyDataLastError extends $dara.Model {
  /**
   * @remarks
   * 稳定的产品错误码；不返回内部任务标识、堆栈或存储地址。
   * 
   * @example
   * ProcessingFailed
   */
  code?: string;
  /**
   * @remarks
   * 可向用户展示的脱敏错误摘要。
   * 
   * @example
   * 文件解析失败。
   */
  message?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      message: 'message',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CompleteProtectedOriginalUploadResponseBodyDataMetadata extends $dara.Model {
  /**
   * @remarks
   * metadataSchema 中声明的字段名；同一请求中不得重复。固定值及系统变量字段由服务端生成，不接受客户覆盖。
   * 
   * This parameter is required.
   * 
   * @example
   * department
   */
  key?: string;
  /**
   * @remarks
   * 按 schema 类型解析的字符串。上传时省略或空值表示未赋值，由 schema 填充；UpdateAsset 中省略、null 或空串表示删除该 key，未提交的 key 保持不变。DATETIME 接受 ISO 8601 含时区、yyyy-MM-dd HH:mm:ss 或 yyyy-MM-dd。
   * 
   * @example
   * engineering
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'key',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CompleteProtectedOriginalUploadResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 资产的稳定 ID。新建时可指定；未指定 assetId 但提供 clientToken 时由平台按资源范围和 clientToken 稳定派生，两者均未提供时每次请求创建新资产。overwrite=true 可以为同一资产登记新的上传会话，新结果发布前继续使用旧发布版本。
   * 
   * @example
   * asset-001
   */
  assetId?: string;
  /**
   * @remarks
   * 本次资产处理使用的有效分块配置。上传显式配置优先于知识库默认值；后续知识库配置修改不改变该快照。
   */
  chunkConfiguration?: CompleteProtectedOriginalUploadResponseBodyDataChunkConfiguration;
  /**
   * @remarks
   * 当前已发布结果的 Chunk 总数，首次发布前为 0；重新分块或编辑处理中仍统计已发布结果。
   * 
   * @example
   * 20
   */
  chunkCount?: number;
  /**
   * @remarks
   * 该资产上传原件的 MIME 类型。
   * 
   * @example
   * application/pdf
   */
  contentType?: string;
  /**
   * @remarks
   * ISO 8601 UTC 时间。
   * 
   * @example
   * 2026-10-27T02:00:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * 禁用后不参与普通查看、检索和下载；管理接口仍受管理权限控制。
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * 当前上传原件的文件名；修改显示名称不改变此值。
   * 
   * @example
   * guide.pdf
   */
  fileName?: string;
  /**
   * @remarks
   * 资产所属知识库。
   * 
   * @example
   * kb-001
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * 当前上传或处理的脱敏错误；不含内部凭据、路径和运行标识。
   */
  lastError?: CompleteProtectedOriginalUploadResponseBodyDataLastError;
  /**
   * @remarks
   * 已生效的完整元数据键值列表，含常量和系统变量结果；涉及检索投影的补丁在新结果发布前不覆盖旧生效值。
   * 
   * @example
   * [{"key":"department","value":"engineering"}]
   */
  metadata?: CompleteProtectedOriginalUploadResponseBodyDataMetadata[];
  /**
   * @remarks
   * 默认采用上传文件名，可通过 UpdateAsset 修改显示名称。
   * 
   * @example
   * guide.pdf
   */
  name?: string;
  /**
   * @remarks
   * 已发布版本存在且资产未禁用、未删除时为 true；重新分块或编辑失败时可能仍为 true，首次处理失败时为 false。
   * 
   * @example
   * true
   */
  publishedResultAvailable?: boolean;
  /**
   * @remarks
   * 当前原件字节数；上传确认前不返回，确认后返回经 OSS HEAD 校验的实际大小。
   * 
   * @example
   * 102400
   */
  sizeBytes?: number;
  /**
   * @remarks
   * 源文件最后修改时间，UTC epoch 毫秒；未提供时不返回。
   * 
   * @example
   * 1793066400000
   */
  sourceModifiedTime?: number;
  /**
   * @remarks
   * 资产导入渠道，如 UPLOAD、OSS；由平台根据可信接入路径记录，不用于授予访问权限。
   * 
   * @example
   * UPLOAD
   */
  sourceType?: string;
  /**
   * @remarks
   * 原件来源的 URI，仅用于溯源，不是下载授权，也不触发服务端抓取。
   * 
   * @example
   * oss://source-bucket/path/guide.pdf
   */
  sourceUri?: string;
  /**
   * @remarks
   * 文档当前上传或处理状态。上传、重建和 Chunk 正文编辑均通过 GetAsset 轮询；PENDING 为等待处理，PROCESSING 为正在处理，完成发布后为 COMPLETED，最终失败为 FAILED 并返回 lastError。不表示某次历史请求的结果。首次处理失败没有可读结果；覆盖上传、重建或编辑期间以及失败后，已发布结果在启用和删除状态允许时仍可读。
   * 
   * @example
   * PROCESSING
   */
  status?: string;
  /**
   * @remarks
   * ISO 8601 UTC 时间。
   * 
   * @example
   * 2026-10-27T02:05:00Z
   */
  updatedAt?: string;
  /**
   * @remarks
   * 资产所属工作空间。
   * 
   * @example
   * ws-001
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      assetId: 'assetId',
      chunkConfiguration: 'chunkConfiguration',
      chunkCount: 'chunkCount',
      contentType: 'contentType',
      createdAt: 'createdAt',
      enabled: 'enabled',
      fileName: 'fileName',
      knowledgeBaseId: 'knowledgeBaseId',
      lastError: 'lastError',
      metadata: 'metadata',
      name: 'name',
      publishedResultAvailable: 'publishedResultAvailable',
      sizeBytes: 'sizeBytes',
      sourceModifiedTime: 'sourceModifiedTime',
      sourceType: 'sourceType',
      sourceUri: 'sourceUri',
      status: 'status',
      updatedAt: 'updatedAt',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetId: 'string',
      chunkConfiguration: CompleteProtectedOriginalUploadResponseBodyDataChunkConfiguration,
      chunkCount: 'number',
      contentType: 'string',
      createdAt: 'string',
      enabled: 'boolean',
      fileName: 'string',
      knowledgeBaseId: 'string',
      lastError: CompleteProtectedOriginalUploadResponseBodyDataLastError,
      metadata: { 'type': 'array', 'itemType': CompleteProtectedOriginalUploadResponseBodyDataMetadata },
      name: 'string',
      publishedResultAvailable: 'boolean',
      sizeBytes: 'number',
      sourceModifiedTime: 'number',
      sourceType: 'string',
      sourceUri: 'string',
      status: 'string',
      updatedAt: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.chunkConfiguration && typeof (this.chunkConfiguration as any).validate === 'function') {
      (this.chunkConfiguration as any).validate();
    }
    if(this.lastError && typeof (this.lastError as any).validate === 'function') {
      (this.lastError as any).validate();
    }
    if(Array.isArray(this.metadata)) {
      $dara.Model.validateArray(this.metadata);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CompleteProtectedOriginalUploadResponseBody extends $dara.Model {
  /**
   * @remarks
   * 请求成功时返回 SUCCESS，失败时返回对应的错误码。
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * 已登记的原件及当前加工状态。ORIGINAL_STORED 表示已保存原件但未发布加工结果。
   */
  data?: CompleteProtectedOriginalUploadResponseBodyData;
  /**
   * @remarks
   * 本次请求返回的 HTTP 状态码。
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * 请求的处理结果。请求失败时，可结合 code 查看原因。
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * 本次请求的唯一标识。排查问题时，请提供此 ID。
   * 
   * @example
   * A4B61D85-7B55-4CE2-A1AC-117D60F34026
   */
  requestId?: string;
  /**
   * @remarks
   * 返回 true 表示原件已合并并保存。请调用 ProcessProtectedOriginal 提交加工任务。
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: CompleteProtectedOriginalUploadResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

