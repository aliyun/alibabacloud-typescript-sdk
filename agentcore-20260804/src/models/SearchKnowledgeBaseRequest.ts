// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SearchKnowledgeBaseRequestBodyAudios extends $dara.Model {
  /**
   * @remarks
   * The pure Base64-encoded audio content. The decoded size cannot exceed 3 MiB, and the maximum duration is 30 seconds. Do not include URLs or data URI prefixes.
   * 
   * @example
   * AAAAHGZ0eXBpc29t
   */
  data?: string;
  /**
   * @remarks
   * The audio format. Valid values: mp3, wav, and m4a.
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
   * The pure Base64-encoded image content. The decoded size cannot exceed 5 MiB, and the total number of pixels cannot exceed 20 million. Do not include URLs or data URI prefixes.
   * 
   * @example
   * iVBORw0KGgo=
   */
  data?: string;
  /**
   * @remarks
   * The image format. Valid values: png and jpeg.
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

export class SearchKnowledgeBaseRequestBodyVideos extends $dara.Model {
  /**
   * @remarks
   * The pure Base64-encoded video content. The decoded size cannot exceed 5 MiB, and the maximum duration is 60 seconds. Do not include URLs or data URI prefixes.
   * 
   * @example
   * AAAAHGZ0eXBpc29t
   */
  data?: string;
  /**
   * @remarks
   * The video format. Valid values: mp4, mov, and webm.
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
   * If this parameter is provided, you must provide both the format and the pure Base64-encoded data. MP3, WAV, and M4A formats are supported. The decoded size cannot exceed 3 MiB, and the maximum duration is 30 seconds.
   */
  audios?: SearchKnowledgeBaseRequestBodyAudios[];
  /**
   * @remarks
   * If this parameter is provided, you must provide both the format and the pure Base64-encoded data. PNG and JPEG formats are supported. The decoded size cannot exceed 5 MiB, and the total number of pixels cannot exceed 20 million.
   */
  images?: SearchKnowledgeBaseRequestBodyImages[];
  /**
   * @remarks
   * The media return mode. Default value: REFERENCE. For ready media results, a mediaToken is returned. You can use the mediaToken to call agentcore:GetChunkMediaUrl to obtain the media download URL. In URL mode, the mediaUrl, expiresAt, and contentType are directly returned based on retrieval permissions. The tokens and signed URLs in both modes are valid for 15 minutes.
   * 
   * @example
   * REFERENCE
   */
  mediaReturnMode?: string;
  /**
   * @remarks
   * The JSON expression tree used to filter retrieval results by document metadata. The maximum length is 8,192 characters. Logical nodes are {"AndAll":[child nodes...]} (all conditions met), {"OrAll":[child nodes...]} (any condition met), and {"NotAll":[child nodes...]} (no conditions met). Nesting is supported. Leaf nodes are {"Key":field name,"Operator":operator,"Value":value}. For In and NotIn operators, use "Values":[values...]. Valid operators are Equals, NotEquals, In, NotIn, GreaterThan, GreaterThanOrEqual, LessThan, LessThanOrEqual, StartsWith, and StringContains. Range operators apply only to LONG, DOUBLE, and DATETIME types. String operators apply only to STRING types. Fields must be declared in the knowledge base metadataSchema. The nesting depth cannot exceed 5, and the total number of leaf conditions cannot exceed 20. DATETIME values accept ISO-8601 format with time zones, yyyy-MM-dd HH:mm:ss, or yyyy-MM-dd. OTS DSL, system fields, and tenant-controlled fields are not supported.
   * 
   * @example
   * {"AndAll":[{"Key":"env","Operator":"In","Values":["prod","staging"]},{"Key":"score","Operator":"GreaterThan","Value":"0.8"}]}
   */
  metadataFilter?: string;
  /**
   * @remarks
   * The retrieval mode. KEYWORD indicates keyword retrieve, VECTOR indicates AISearch, and HYBRID indicates hybrid retrieve. If this parameter is omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is HYBRID.
   * 
   * @example
   * HYBRID
   */
  mode?: string;
  /**
   * @remarks
   * The text used for both keyword retrieve and AISearch. The maximum length is 4,096 characters.
   * 
   * @example
   * Product documentation
   */
  query?: string;
  /**
   * @remarks
   * The fusion algorithm. RRF indicates reciprocal rank fusion, and WEIGHTED indicates weighted normalization fusion. This parameter takes effect only in HYBRID mode. If WEIGHTED is explicitly passed in a non-HYBRID mode, an InvalidParameter error is returned. If this parameter is omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is RRF.
   * 
   * @example
   * RRF
   */
  rankAlgorithm?: string;
  /**
   * @remarks
   * Specifies whether to enable reranking. This parameter applies to the KEYWORD, VECTOR, and HYBRID modes. An explicit value overrides the knowledge base configuration. If this parameter is omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is false.
   */
  rerank?: boolean;
  /**
   * @remarks
   * The reranking model. This parameter takes effect in all retrieval modes when reranking is enabled. Valid values: qwen3-rerank, qwen3.7-text-rerank, gte-rerank-v2, and qwen3-vl-rerank. If this parameter is omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is qwen3-rerank. Score distributions of different models cannot be compared horizontally. Use the same model for a single knowledge base.
   * 
   * @example
   * qwen3-rerank
   */
  rerankModel?: string;
  /**
   * @remarks
   * The types of chunks to return. You can specify a combination of TEXT, IMAGE, AUDIO, and VIDEO. Empty arrays and duplicate values are not allowed. If this parameter is omitted, all chunk types supported by the knowledge base are retrieved. For plain text knowledge bases, only TEXT is retrieved. You can also omit this parameter when querying with images, audio, or video. Specify TEXT to retrieve only the main text.
   * 
   * @example
   * ["IMAGE"]
   */
  resultTypes?: string[];
  /**
   * @remarks
   * The RRF fusion parameter k that overrides the knowledge base configuration for this request. This parameter takes effect only in HYBRID mode and must be greater than 0. If this parameter is omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is 60.
   * 
   * @example
   * 60
   */
  rrfK?: number;
  /**
   * @remarks
   * The expected number of results. Valid values: 1 to 100. If this parameter is omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is 10. The actual number of results may be smaller after permission and filter verification.
   * 
   * @example
   * 10
   */
  topK?: number;
  /**
   * @remarks
   * The vector weight for WEIGHTED fusion. Valid values: 0 to 1. The keyword weight is 1 minus this value. If this parameter is omitted, the knowledge base configuration is used. If the knowledge base is not configured, the default value is 0.7.
   * 
   * @example
   * 0.7
   */
  vectorWeight?: number;
  /**
   * @remarks
   * If this parameter is provided, you must provide both the format and the pure Base64-encoded data. MP4, MOV, and WebM formats are supported. The decoded size cannot exceed 5 MiB, and the maximum duration is 60 seconds.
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
   * The retrieval text and the retrieval configuration overrides for this request. If the mode, count, fusion, and reranking parameters are omitted, the knowledge base configuration is used. If the knowledge base is not configured, the system default values specified in each field description are used. If metadataFilter is omitted, no metadata filtering is applied.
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

