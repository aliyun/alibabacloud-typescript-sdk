// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BeginAssetUploadRequestBodyChunkConfigurationPreprocessRules extends $dara.Model {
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

export class BeginAssetUploadRequestBodyChunkConfiguration extends $dara.Model {
  /**
   * @remarks
   * 仅 BY_HEADING 生效。标题层级为 1 至 6，层级数字小于或等于该值的标题作为分块边界。
   * 
   * @example
   * 2
   */
  headingLevel?: number;
  /**
   * @remarks
   * 分块的最大字符数，取值为 1 至 6000。
   * 
   * @example
   * 512
   */
  maxChunkSize?: number;
  /**
   * @remarks
   * 仅 BY_LENGTH 生效。相邻分块的重叠字符数，取值大于等于 0 且小于 maxChunkSize，默认为 0。
   * 
   * @example
   * 40
   */
  overlapSize?: number;
  /**
   * @remarks
   * 切分前的文本预处理规则。
   */
  preprocessRules?: BeginAssetUploadRequestBodyChunkConfigurationPreprocessRules;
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
   * 分块策略。AUTO 表示自动分块，BY_SEPARATOR 表示按分隔符分块。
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
      preprocessRules: BeginAssetUploadRequestBodyChunkConfigurationPreprocessRules,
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

export class BeginAssetUploadRequestBodyMetadata extends $dara.Model {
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

export class BeginAssetUploadRequestBody extends $dara.Model {
  /**
   * @remarks
   * 资产标识。省略时自动生成。如果同时省略 clientToken，每次请求都将创建新资产。覆盖上传时请指定已有资产的 ID。
   * 
   * @example
   * asset-001
   */
  assetId?: string;
  /**
   * @remarks
   * 智能模式下请省略。自定义模式可设置本次上传的文档分块策略。支持 AUTO 和 BY_SEPARATOR。maxChunkSize 为 1 至 6000 个字符。省略时使用知识库默认配置。
   * 
   * @example
   * {"strategy":"AUTO","maxChunkSize":1000}
   */
  chunkConfiguration?: BeginAssetUploadRequestBodyChunkConfiguration;
  /**
   * @remarks
   * 原件 MIME 类型，省略时根据 fileName 推断。PUT 请求须原样携带响应 headers 中的 Content-Type。
   * 
   * @example
   * application/pdf
   */
  contentType?: string;
  /**
   * @remarks
   * 原件文件名，最长 255 个字符，不得携带路径。新增和覆盖时，文件类型必须在知识库允许的上传范围内。多模态库的允许类型可通过 GetKnowledgeBase 返回的 multimodal.assetTypes 查看。图片支持 png、jpg、jpeg，音频支持 mp3、wav、m4a，视频支持 mp4、mov、webm。文档内嵌图片不受独立图片上传限制。
   * 
   * This parameter is required.
   * 
   * @example
   * guide.pdf
   */
  fileName?: string;
  /**
   * @remarks
   * 资产级元数据键值对，仅允许 metadataSchema 声明的字段，value 使用字符串表示并按字段类型校验。value 省略、为 null 或空字符串时视为未提供，按 schema 中的固定值或系统变量自动填充；客户端显式覆盖固定值或系统变量字段时由后端拒绝。
   * 
   * @example
   * [{"key":"category","value":"manual"}]
   */
  metadata?: BeginAssetUploadRequestBodyMetadata[];
  /**
   * @remarks
   * 是否允许覆盖同一 assetId 的资产，默认为 false。设置为 true 时，若满足 sourceETag 的复用条件，则复用上传会话。
   * 
   * @example
   * false
   */
  overwrite?: boolean;
  /**
   * @remarks
   * 来源文件的版本标识，如源对象的 ETag，最长 1024 个字符，不能为空或仅包含空白。指定 assetId 和 overwrite=true 时，如果来源、版本、导入参数及处理配置均未改变，可复用当前有效会话。省略该字段则不按来源版本去重。
   * 
   * @example
   * source-etag-v1
   */
  sourceETag?: string;
  /**
   * @remarks
   * 可选的上游源系统最后修改时间，epoch 毫秒，由客户声明、系统不核实；用于 SOURCE_MODIFIED_TIME 系统变量，不传时该变量为空，事件流导入时由系统维护。
   * 
   * @example
   * 1788000000000
   */
  sourceModifiedTime?: number;
  /**
   * @remarks
   * 可选的上游原件出处，最长 1024 个字符，由客户声明、系统不核实；用于 SOURCE_URI 系统变量，不传时该变量为空，事件流导入时由系统维护。
   * 
   * @example
   * oss://my-bucket/docs/guide.pdf
   */
  sourceUri?: string;
  /**
   * @remarks
   * 当前资产的标签，最多 64 个，每个为 1 至 128 个字符。重复标签会去重。覆盖上传时省略则保留已发布的标签。
   * 
   * @example
   * ["设备维护"]
   */
  tags?: string[];
  static names(): { [key: string]: string } {
    return {
      assetId: 'assetId',
      chunkConfiguration: 'chunkConfiguration',
      contentType: 'contentType',
      fileName: 'fileName',
      metadata: 'metadata',
      overwrite: 'overwrite',
      sourceETag: 'sourceETag',
      sourceModifiedTime: 'sourceModifiedTime',
      sourceUri: 'sourceUri',
      tags: 'tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetId: 'string',
      chunkConfiguration: BeginAssetUploadRequestBodyChunkConfiguration,
      contentType: 'string',
      fileName: 'string',
      metadata: { 'type': 'array', 'itemType': BeginAssetUploadRequestBodyMetadata },
      overwrite: 'boolean',
      sourceETag: 'string',
      sourceModifiedTime: 'number',
      sourceUri: 'string',
      tags: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(this.chunkConfiguration && typeof (this.chunkConfiguration as any).validate === 'function') {
      (this.chunkConfiguration as any).validate();
    }
    if(Array.isArray(this.metadata)) {
      $dara.Model.validateArray(this.metadata);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BeginAssetUploadRequest extends $dara.Model {
  /**
   * @remarks
   * 新建资产或为已有资产申请上传地址。
   * 
   * This parameter is required.
   */
  body?: BeginAssetUploadRequestBody;
  /**
   * @remarks
   * 可选的幂等标识，最长 128 个字符，不能仅包含空白。仅对该资产最近一次上传请求有效。以相同标识重试时，请保持所有参数一致，否则返回 409。再次发起上传会替换前一次标识。
   * 
   * @example
   * asset-upload-001
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: BeginAssetUploadRequestBody,
      clientToken: 'string',
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

