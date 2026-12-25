// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SearchKnowledgeBaseRequestBodyAudios extends $dara.Model {
  /**
   * @remarks
   * 纯 Base64 编码，解码后不超过 3 MiB。最长 30 秒。禁止传入 URL 或 data URI 前缀。
   * 
   * @example
   * AAAAHGZ0eXBpc29t
   */
  data?: string;
  /**
   * @remarks
   * 支持 mp3、wav、m4a。
   * 
   * @example
   * mp3
   */
  format?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      format: 'format',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: 'string',
      format: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SearchKnowledgeBaseRequestBodyImages extends $dara.Model {
  /**
   * @remarks
   * 纯 Base64 编码，解码后不超过 5 MiB，像素总数不超过 2000 万。禁止传入 URL 或 data URI 前缀。
   * 
   * @example
   * iVBORw0KGgo=
   */
  data?: string;
  /**
   * @remarks
   * 支持 png 和 jpeg。
   * 
   * @example
   * png
   */
  format?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      format: 'format',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: 'string',
      format: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SearchKnowledgeBaseRequestBodyTags extends $dara.Model {
  /**
   * @remarks
   * 文档必须同时包含全部指定标签。
   * 
   * @example
   * ["设备维护","水泵"]
   */
  andAll?: string[];
  /**
   * @remarks
   * 文档包含任一指定标签即可。
   * 
   * @example
   * ["设备维护","水泵"]
   */
  orAll?: string[];
  static names(): { [key: string]: string } {
    return {
      andAll: 'andAll',
      orAll: 'orAll',
    };
  }

  static types(): { [key: string]: any } {
    return {
      andAll: { 'type': 'array', 'itemType': 'string' },
      orAll: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.andAll)) {
      $dara.Model.validateArray(this.andAll);
    }
    if(Array.isArray(this.orAll)) {
      $dara.Model.validateArray(this.orAll);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SearchKnowledgeBaseRequestBodyVideos extends $dara.Model {
  /**
   * @remarks
   * 纯 Base64 编码，解码后不超过 5 MiB，最长 60 秒。禁止传入 URL 或 data URI 前缀。
   * 
   * @example
   * AAAAHGZ0eXBpc29t
   */
  data?: string;
  /**
   * @remarks
   * 支持 mp4、mov、webm。
   * 
   * @example
   * mp4
   */
  format?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      format: 'format',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: 'string',
      format: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SearchKnowledgeBaseRequestBody extends $dara.Model {
  /**
   * @remarks
   * 提供此项时，须同时提供 format 和纯 Base64 编码的 data。支持 mp3、wav、m4a，解码后不超过 3 MiB，最长 30 秒。
   */
  audios?: SearchKnowledgeBaseRequestBodyAudios[];
  /**
   * @remarks
   * 提供此项时，须同时提供 format 和纯 Base64 编码的 data。支持 png 和 jpeg，解码后不超过 5 MiB，像素总数不超过 2000 万。
   */
  images?: SearchKnowledgeBaseRequestBodyImages[];
  /**
   * @remarks
   * 默认 REFERENCE。已就绪的媒体结果返回 mediaToken，使用 mediaToken 通过 agentcore:GetChunkMediaUrl 换取媒体下载地址。URL 模式凭检索权限直接返回 mediaUrl、expiresAt 和 contentType。两种模式的令牌和签名地址有效期均为 15 分钟。
   * 
   * @example
   * REFERENCE
   */
  mediaReturnMode?: string;
  /**
   * @remarks
   * The JSON expression tree used to filter search results by document metadata. The maximum length is 8,192 characters. Logical nodes include {"AndAll":[child nodes...]} (all conditions met), {"OrAll":[child nodes...]} (any condition met), and {"NotAll":[child nodes...]} (no conditions met). Nesting is supported. Leaf nodes are formatted as {"Key":field name,"Operator":operator,"Value":value}. For In and NotIn operators, use "Values":[values...]. Valid operators include Equals, NotEquals, In, NotIn, GreaterThan, GreaterThanOrEqual, LessThan, LessThanOrEqual, StartsWith, and StringContains. Range operators apply only to LONG, DOUBLE, and DATETIME types. String operators apply only to the STRING type. Fields must be declared in the metadataSchema of the knowledge base. The nesting depth cannot exceed 5, and the total number of leaf conditions cannot exceed 20. DATETIME values accept ISO-8601 format with time zones, yyyy-MM-dd HH:mm:ss, or yyyy-MM-dd. OTS DSL, system fields, and tenant control fields are not accepted.
   * 
   * @example
   * {"AndAll":[{"Key":"env","Operator":"In","Values":["prod","staging"]},{"Key":"score","Operator":"GreaterThan","Value":"0.8"}]}
   */
  metadataFilter?: string;
  /**
   * @remarks
   * The retrieve mode. Valid values:
   * - KEYWORD: Keyword retrieve.
   * - VECTOR: Vector retrieve.
   * - HYBRID: Hybrid retrieve.
   * If this parameter is omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is HYBRID.
   * 
   * @example
   * HYBRID
   */
  mode?: string;
  /**
   * @remarks
   * The text used for both keyword retrieve and vector retrieve. The maximum length is 4,096 characters.
   * 
   * @example
   * Product documentation
   */
  query?: string;
  /**
   * @remarks
   * The fusion algorithm. Valid values:
   * - RRF: Reciprocal rank fusion.
   * - WEIGHTED: Weighted normalization fusion.
   * This parameter takes effect only in HYBRID mode. If WEIGHTED is explicitly passed in a non-HYBRID mode, an InvalidParameter error is returned. If this parameter is omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is RRF.
   * 
   * @example
   * RRF
   */
  rankAlgorithm?: string;
  /**
   * @remarks
   * Specifies whether to rerank the results. This parameter applies to the KEYWORD, VECTOR, and HYBRID modes. An explicit value overrides the knowledge base configuration. If this parameter is omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is false.
   */
  rerank?: boolean;
  /**
   * @remarks
   * The reranking model. This parameter takes effect in all search modes when reranking is enabled. Valid values: qwen3-rerank, qwen3.7-text-rerank, gte-rerank-v2, and qwen3-vl-rerank. If this parameter is omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is qwen3-rerank. Score distributions across different models are not comparable. Use a fixed model for each knowledge base.
   * 
   * @example
   * qwen3-rerank
   */
  rerankModel?: string;
  /**
   * @remarks
   * 可组合指定 TEXT、IMAGE、AUDIO 或 VIDEO，不允许空数组或重复值。省略时检索知识库支持的全部切片类型，纯文本库仅检索 TEXT。使用图片、音频或视频查询时也可省略。仅检索正文时请指定 TEXT。
   * 
   * @example
   * ["IMAGE"]
   */
  resultTypes?: string[];
  /**
   * @remarks
   * The RRF fusion parameter k that overrides the knowledge base configuration for the current request. This parameter takes effect only in HYBRID mode and must be greater than 0. If this parameter is omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is 60.
   * 
   * @example
   * 60
   */
  rrfK?: number;
  /**
   * @remarks
   * 按文档标签筛选切片。省略时不按标签过滤。指定时只能填写 orAll 和 andAll 中的一项。每项支持 1 至 64 个标签，每个标签为 1 至 128 个字符，重复标签会去重。同时指定 metadataFilter 时，文档必须同时满足标签和元数据过滤条件。
   */
  tags?: SearchKnowledgeBaseRequestBodyTags;
  /**
   * @remarks
   * The expected number of results. Valid values: 1 to 100. If this parameter is omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is 10. The actual number of results may be smaller after permission and filtering verification.
   * 
   * @example
   * 10
   */
  topK?: number;
  /**
   * @remarks
   * The vector path weight for WEIGHTED fusion. Valid values: 0 to 1. The keyword path weight is 1 minus this value. If this parameter is omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is 0.7.
   * 
   * @example
   * 0.7
   */
  vectorWeight?: number;
  /**
   * @remarks
   * 提供此项时，须同时提供 format 和纯 Base64 编码的 data。支持 mp4、mov、webm，解码后不超过 5 MiB，最长 60 秒。
   */
  videos?: SearchKnowledgeBaseRequestBodyVideos[];
  static names(): { [key: string]: string } {
    return {
      audios: 'audios',
      images: 'images',
      mediaReturnMode: 'mediaReturnMode',
      metadataFilter: 'metadataFilter',
      mode: 'mode',
      query: 'query',
      rankAlgorithm: 'rankAlgorithm',
      rerank: 'rerank',
      rerankModel: 'rerankModel',
      resultTypes: 'resultTypes',
      rrfK: 'rrfK',
      tags: 'tags',
      topK: 'topK',
      vectorWeight: 'vectorWeight',
      videos: 'videos',
    };
  }

  static types(): { [key: string]: any } {
    return {
      audios: { 'type': 'array', 'itemType': SearchKnowledgeBaseRequestBodyAudios },
      images: { 'type': 'array', 'itemType': SearchKnowledgeBaseRequestBodyImages },
      mediaReturnMode: 'string',
      metadataFilter: 'string',
      mode: 'string',
      query: 'string',
      rankAlgorithm: 'string',
      rerank: 'boolean',
      rerankModel: 'string',
      resultTypes: { 'type': 'array', 'itemType': 'string' },
      rrfK: 'number',
      tags: SearchKnowledgeBaseRequestBodyTags,
      topK: 'number',
      vectorWeight: 'number',
      videos: { 'type': 'array', 'itemType': SearchKnowledgeBaseRequestBodyVideos },
    };
  }

  validate() {
    if(Array.isArray(this.audios)) {
      $dara.Model.validateArray(this.audios);
    }
    if(Array.isArray(this.images)) {
      $dara.Model.validateArray(this.images);
    }
    if(Array.isArray(this.resultTypes)) {
      $dara.Model.validateArray(this.resultTypes);
    }
    if(this.tags && typeof (this.tags as any).validate === 'function') {
      (this.tags as any).validate();
    }
    if(Array.isArray(this.videos)) {
      $dara.Model.validateArray(this.videos);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SearchKnowledgeBaseRequest extends $dara.Model {
  /**
   * @remarks
   * The search text and the search configuration overrides for the current request. If the mode, count, fusion, and reranking parameters are omitted, the knowledge base configuration is used. If the knowledge base is not configured, the system default values specified in each field description are used. If metadataFilter is omitted, no metadata filtering is applied.
   * 
   * This parameter is required.
   */
  body?: SearchKnowledgeBaseRequestBody;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: SearchKnowledgeBaseRequestBody,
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

