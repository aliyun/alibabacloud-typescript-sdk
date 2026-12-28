// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SearchKnowledgeBaseRequestBodyAudios extends $dara.Model {
  /**
   * @remarks
   * The pure Base64-encoded audio content. The decoded size cannot exceed 3 MiB, and the maximum duration is 30 seconds. Do not include URL or data URI prefixes.
   * 
   * @example
   * AAAAHGZ0eXBpc29t
   */
  data?: string;
  /**
   * @remarks
   * The audio format. MP3, WAV, and M4A are supported.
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
   * The pure Base64-encoded image content. The decoded size cannot exceed 5 MiB, and the total number of pixels cannot exceed 20 million. Do not include URL or data URI prefixes.
   * 
   * @example
   * iVBORw0KGgo=
   */
  data?: string;
  /**
   * @remarks
   * The image format. PNG and JPEG are supported.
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
   * The document must contain all the specified tags.
   * 
   * @example
   * ["设备维护","水泵"]
   */
  andAll?: string[];
  /**
   * @remarks
   * The document matches if it contains any of the specified tags.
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
   * The pure Base64-encoded video content. The decoded size cannot exceed 5 MiB, and the maximum duration is 60 seconds. Do not include URL or data URI prefixes.
   * 
   * @example
   * AAAAHGZ0eXBpc29t
   */
  data?: string;
  /**
   * @remarks
   * The video format. MP4, MOV, and WebM are supported.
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
   * The audio query. If this parameter is provided, you must provide both the format and the pure Base64-encoded data. MP3, WAV, and M4A formats are supported. The decoded size cannot exceed 3 MiB, and the maximum duration is 30 seconds.
   */
  audios?: SearchKnowledgeBaseRequestBodyAudios[];
  /**
   * @remarks
   * The image query. If this parameter is provided, you must provide both the format and the pure Base64-encoded data. PNG and JPEG formats are supported. The decoded size cannot exceed 5 MiB, and the total number of pixels cannot exceed 20 million.
   */
  images?: SearchKnowledgeBaseRequestBodyImages[];
  /**
   * @remarks
   * The media return mode. Default value: REFERENCE. For ready media results, a mediaToken is returned. You can use the mediaToken to call agentcore:GetChunkMediaUrl to obtain the media download URL. In URL mode, the mediaUrl, expiresAt, and contentType are returned directly based on search permissions. The tokens and signed URLs in both modes are valid for 15 minutes.
   * 
   * @example
   * REFERENCE
   */
  mediaReturnMode?: string;
  /**
   * @remarks
   * The JSON expression tree used to filter search results based on document metadata. The maximum length is 8,192 characters. Logical nodes include {"AndAll":[child nodes...]} (all conditions met), {"OrAll":[child nodes...]} (any condition met), and {"NotAll":[child nodes...]} (no conditions met). Nesting is supported. Leaf nodes are formatted as {"Key":field name,"Operator":operator,"Value":value}. For In and NotIn operators, use "Values":[values...]. Valid operators are Equals, NotEquals, In, NotIn, GreaterThan, GreaterThanOrEqual, LessThan, LessThanOrEqual, StartsWith, and StringContains. Range operators apply only to LONG, DOUBLE, and DATETIME types. String operators apply only to the STRING type. Fields must be declared in the knowledge base metadataSchema. The nesting depth cannot exceed 5, and the total number of leaf conditions cannot exceed 20. DATETIME values accept ISO-8601 format with time zones, yyyy-MM-dd HH:mm:ss, or yyyy-MM-dd. OTS DSL, system fields, and tenant-controlled fields are not accepted.
   * 
   * @example
   * {"AndAll":[{"Key":"env","Operator":"In","Values":["prod","staging"]},{"Key":"score","Operator":"GreaterThan","Value":"0.8"}]}
   */
  metadataFilter?: string;
  /**
   * @remarks
   * The retrieval mode. KEYWORD indicates keyword retrieval, VECTOR indicates vector retrieval, and HYBRID indicates hybrid retrieval. If omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is HYBRID.
   * 
   * @example
   * HYBRID
   */
  mode?: string;
  /**
   * @remarks
   * The text used for both keyword retrieval and vector retrieval. The maximum length is 4,096 characters.
   * 
   * @example
   * Product documentation
   */
  query?: string;
  /**
   * @remarks
   * The fusion algorithm. RRF indicates reciprocal rank fusion, and WEIGHTED indicates weighted normalization fusion. This parameter takes effect only in HYBRID mode. If WEIGHTED is explicitly passed in a non-HYBRID mode, an InvalidParameter error is returned. If omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is RRF.
   * 
   * @example
   * RRF
   */
  rankAlgorithm?: string;
  /**
   * @remarks
   * Specifies whether to enable reranking. This parameter applies to the KEYWORD, VECTOR, and HYBRID modes. An explicit value overrides the knowledge base configuration. If omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is false.
   */
  rerank?: boolean;
  /**
   * @remarks
   * The reranking model. This parameter takes effect in all search modes when reranking is enabled. Valid values: qwen3-rerank, qwen3.7-text-rerank, gte-rerank-v2, and qwen3-vl-rerank. If omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is qwen3-rerank. Score distributions of different models cannot be compared horizontally. Use the same model for a specific knowledge base.
   * 
   * @example
   * qwen3-rerank
   */
  rerankModel?: string;
  /**
   * @remarks
   * The returned chunk types. You can specify a combination of TEXT, IMAGE, AUDIO, or VIDEO. Empty arrays or duplicate values are not allowed. If omitted, all chunk types supported by the knowledge base are searched. For plain text knowledge bases, only TEXT is searched. This parameter can also be omitted when using image, audio, or video queries. Specify TEXT to search only the body text.
   * 
   * @example
   * ["IMAGE"]
   */
  resultTypes?: string[];
  /**
   * @remarks
   * The RRF fusion parameter k that overrides the knowledge base configuration for the current request. This parameter takes effect only in HYBRID mode and must be greater than 0. If omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is 60.
   * 
   * @example
   * 60
   */
  rrfK?: number;
  /**
   * @remarks
   * The document tag filter used to filter chunks. If omitted, no tag filtering is applied. If specified, you can fill in only one of orAll and andAll. Each item supports 1 to 64 tags. Each tag must be 1 to 128 characters in length. Duplicate tags are automatically deduplicated. If metadataFilter is also specified, the document must meet both the tag and metadata filtering conditions.
   */
  tags?: SearchKnowledgeBaseRequestBodyTags;
  /**
   * @remarks
   * The expected number of results. Valid values: 1 to 100. If omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is 10. The actual number of results may be smaller after permission and filtering verification.
   * 
   * @example
   * 10
   */
  topK?: number;
  /**
   * @remarks
   * The vector path weight for WEIGHTED fusion. Valid values: 0 to 1. The keyword path weight is 1 minus this value. If omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is 0.7.
   * 
   * @example
   * 0.7
   */
  vectorWeight?: number;
  /**
   * @remarks
   * The video query. If this parameter is provided, you must provide both the format and the pure Base64-encoded data. MP4, MOV, and WebM formats are supported. The decoded size cannot exceed 5 MiB, and the maximum duration is 60 seconds.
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
   * The search text and the search configuration overrides for the current request. If mode, count, fusion, and reranking parameters are omitted, the knowledge base configuration is used. If the knowledge base is not configured, the system default values specified in each field description are used. If metadataFilter is omitted, no metadata filtering is applied.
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

