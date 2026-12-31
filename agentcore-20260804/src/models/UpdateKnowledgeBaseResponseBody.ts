// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateKnowledgeBaseResponseBodyDataChunkConfigurationPreprocessRules extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to remove URLs and email addresses during parsing.
   * 
   * @example
   * false
   */
  removeUrlsAndEmails?: boolean;
  /**
   * @remarks
   * Specifies whether to replace consecutive spaces, line breaks, and tabs with a single space.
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

export class UpdateKnowledgeBaseResponseBodyDataChunkConfiguration extends $dara.Model {
  /**
   * @remarks
   * Required when the strategy is BY_HEADING. Valid values: 1 to 6. Headings with a level less than or equal to this value are used as boundaries. Deeper headings are retained in the body text. Overlong sections fall back to paragraph or sentence chunking. Documents without headings fall back to intelligent chunking. Ignored for other strategies and validated by the backend based on the strategy.
   * 
   * @example
   * 2
   */
  headingLevel?: number;
  /**
   * @remarks
   * The maximum number of characters per chunk, ranging from 1 to 6000. This follows the character length metric of EB and is not the token count. If omitted, the server-side default value is used.
   * 
   * @example
   * 512
   */
  maxChunkSize?: number;
  /**
   * @remarks
   * Applies only to the BY_LENGTH strategy. The unit is characters, and the default value is 0. Valid values must be greater than or equal to 0 and less than the valid maxChunkSize, ensuring the total length does not exceed the maximum chunk size after overlapping. Ignored for other strategies and validated by the backend based on the strategy.
   * 
   * @example
   * 40
   */
  overlapSize?: number;
  /**
   * @remarks
   * The text preprocessing rules applied before chunking.
   */
  preprocessRules?: UpdateKnowledgeBaseResponseBodyDataChunkConfigurationPreprocessRules;
  /**
   * @remarks
   * Required and non-empty when the strategy is BY_SEPARATOR. Matches the literal string as a whole without using regular expressions. Ignored for other strategies.
   * 
   * @example
   * \n\n
   */
  separator?: string;
  /**
   * @remarks
   * Returns the saved chunking strategy. AUTO indicates automatic chunking, and BY_SEPARATOR indicates separator-based chunking. BY_LENGTH and BY_HEADING are returned only for backward compatibility with historical configurations. Only AUTO and BY_SEPARATOR are accepted when creating or updating configurations in the first phase.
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
      preprocessRules: UpdateKnowledgeBaseResponseBodyDataChunkConfigurationPreprocessRules,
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

export class UpdateKnowledgeBaseResponseBodyDataEncryption extends $dara.Model {
  /**
   * @remarks
   * The version of the verified coverage list.
   * 
   * @example
   * kb-customer-envelope-index-v1
   */
  coverageVersion?: string;
  /**
   * @remarks
   * The detailed status returned by the current key probe. Valid values: AVAILABLE, ACCESS_DENIED, KEY_DISABLED, KEY_PENDING_DELETION, KEY_NOT_FOUND, and DEPENDENCY_UNAVAILABLE. If real-time probing is not performed, the value is PENDING_VERIFICATION.
   * 
   * @example
   * AVAILABLE
   */
  keyStatus?: string;
  /**
   * @remarks
   * Only the masked key ID for identification is returned.
   * 
   * @example
   * ****b1c2d3
   */
  maskedKeyId?: string;
  /**
   * @remarks
   * Valid values: NONE indicates that resource-level KMS encryption is disabled, PLATFORM_MANAGED indicates platform-managed encryption, and CUSTOMER_MANAGED indicates customer-managed keys.
   * 
   * @example
   * CUSTOMER_MANAGED
   */
  mode?: string;
  /**
   * @remarks
   * Indicates whether protected processing is enabled for the resource. The key is still verified before processing.
   */
  protectedProcessingEnabled?: boolean;
  /**
   * @remarks
   * Indicates whether the published version of the knowledge base can be queried through existing search endpoints. This is independent of the verification status for the physical encryption of index replicas.
   */
  protectedSearchEnabled?: boolean;
  /**
   * @remarks
   * This field is omitted in NONE mode. Valid values: UNVERIFIED indicates that the coverage is pending verification, ORIGINALS_ONLY indicates original files, ORIGINALS_AND_PROCESSING indicates original files and processed artifacts, and OTS_BASE_TABLES_AND_OSS_BUCKET indicates the default encryption configuration for OTS base tables and OSS buckets.
   * 
   * @example
   * ORIGINALS_ONLY
   */
  scope?: string;
  static names(): { [key: string]: string } {
    return {
      coverageVersion: 'coverageVersion',
      keyStatus: 'keyStatus',
      maskedKeyId: 'maskedKeyId',
      mode: 'mode',
      protectedProcessingEnabled: 'protectedProcessingEnabled',
      protectedSearchEnabled: 'protectedSearchEnabled',
      scope: 'scope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      coverageVersion: 'string',
      keyStatus: 'string',
      maskedKeyId: 'string',
      mode: 'string',
      protectedProcessingEnabled: 'boolean',
      protectedSearchEnabled: 'boolean',
      scope: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateKnowledgeBaseResponseBodyDataLastError extends $dara.Model {
  /**
   * @remarks
   * The stable product error code. Internal task identifiers, stack traces, or storage addresses are not returned.
   * 
   * @example
   * ProcessingFailed
   */
  code?: string;
  /**
   * @remarks
   * The masked error summary that can be displayed to users.
   * 
   * @example
   * File parsing failed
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

export class UpdateKnowledgeBaseResponseBodyDataMetadataSchema extends $dara.Model {
  /**
   * @remarks
   * The name of the metadata field for the knowledge base within the workspace. It must be unique within the same schema and cannot use reserved system control fields.
   * 
   * This parameter is required.
   * 
   * @example
   * department
   */
  name?: string;
  /**
   * @remarks
   * STRING, LONG, DOUBLE, BOOLEAN, or DATETIME. Uploaded and updated string values are parsed by the backend based on this type. Nested objects are not accepted.
   * 
   * This parameter is required.
   * 
   * @example
   * STRING
   */
  type?: string;
  /**
   * @remarks
   * A fixed value or system variable name. Supported variables include DOCUMENT_NAME, FILE_TYPE, FILE_SIZE, DOCUMENT_UPLOAD_TIME, SOURCE_TYPE, SOURCE_URI, and SOURCE_MODIFIED_TIME. In this API operation, DOCUMENT_* refers to the original asset. The variable names are retained for EB compatibility.
   * 
   * @example
   * engineering
   */
  value?: string;
  /**
   * @remarks
   * CONSTANT indicates a constant. If the value is not empty, a fixed value is used. If no value is configured, the value is assigned during upload. SYSTEM_VARIABLE indicates that the value is generated by the system and cannot be overwritten by users. The schema cannot be modified after creation.
   * 
   * This parameter is required.
   * 
   * @example
   * CONSTANT
   */
  valueMode?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      type: 'type',
      value: 'value',
      valueMode: 'valueMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      type: 'string',
      value: 'string',
      valueMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateKnowledgeBaseResponseBodyDataMultimodalAudio extends $dara.Model {
  /**
   * @remarks
   * AUTO indicates automatic slicing based on voice content. FIXED_DURATION indicates slicing based on a fixed duration. Default value: AUTO.
   * 
   * @example
   * FIXED_DURATION
   */
  chunkStrategy?: string;
  /**
   * @remarks
   * Valid values are integers from 1 to 600, in seconds. This parameter is required only when chunkStrategy is set to FIXED_DURATION. Do not specify this parameter when automatic chunking is used.
   * 
   * @example
   * 6
   */
  segmentSeconds?: number;
  static names(): { [key: string]: string } {
    return {
      chunkStrategy: 'chunkStrategy',
      segmentSeconds: 'segmentSeconds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chunkStrategy: 'string',
      segmentSeconds: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateKnowledgeBaseResponseBodyDataMultimodalImage extends $dara.Model {
  /**
   * @remarks
   * AUTO indicates automatic slicing by the system. SINGLE_IMAGE indicates one slice per image. The default value is AUTO in intelligent mode and SINGLE_IMAGE in custom mode.
   * 
   * @example
   * SINGLE_IMAGE
   */
  chunkStrategy?: string;
  /**
   * @remarks
   * If omitted, the value is selected by the system. The current default value is 1024. qwen3-vl-embedding supports 256, 512, 768, 1024, 1536, 2048, and 2560. qwen2.5-vl-embedding supports 512, 768, 1024, and 2048. tongyi-embedding-vision-plus supports 64, 128, 256, 512, 1024, and 1152.
   * 
   * @example
   * 1024
   */
  embeddingDimension?: number;
  /**
   * @remarks
   * The vector model shared by embedded images in documents and independent images. If omitted, the model is selected based on the region where the knowledge base is located. Select a model available in the current region.
   * 
   * @example
   * qwen3-vl-embedding
   */
  embeddingModel?: string;
  static names(): { [key: string]: string } {
    return {
      chunkStrategy: 'chunkStrategy',
      embeddingDimension: 'embeddingDimension',
      embeddingModel: 'embeddingModel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chunkStrategy: 'string',
      embeddingDimension: 'number',
      embeddingModel: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateKnowledgeBaseResponseBodyDataMultimodalTextChunkConfigurationPreprocessRules extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to remove URLs and email addresses during parsing.
   * 
   * @example
   * false
   */
  removeUrlsAndEmails?: boolean;
  /**
   * @remarks
   * Specifies whether to replace consecutive spaces, line breaks, and tabs with a single space.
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

export class UpdateKnowledgeBaseResponseBodyDataMultimodalTextChunkConfiguration extends $dara.Model {
  /**
   * @remarks
   * Applies only to the BY_HEADING strategy. The heading level ranges from 1 to 6. Headings with a level less than or equal to this value are used as chunk boundaries.
   * 
   * @example
   * 2
   */
  headingLevel?: number;
  /**
   * @remarks
   * The maximum number of characters per chunk. Valid values: 1 to 6000. Default value: 512.
   * 
   * @example
   * 1024
   */
  maxChunkSize?: number;
  /**
   * @remarks
   * Applies only to the BY_LENGTH strategy. The number of overlapping characters between adjacent chunks. Valid values: 0 to a value less than maxChunkSize. Default value: 0.
   * 
   * @example
   * 40
   */
  overlapSize?: number;
  /**
   * @remarks
   * The text preprocessing rules applied before chunking.
   */
  preprocessRules?: UpdateKnowledgeBaseResponseBodyDataMultimodalTextChunkConfigurationPreprocessRules;
  /**
   * @remarks
   * Required and non-empty when the strategy is BY_SEPARATOR. Matches the literal string as a whole without using regular expressions. Ignored for other strategies.
   * 
   * @example
   * \n\n
   */
  separator?: string;
  /**
   * @remarks
   * Defaults to AUTO if omitted, which chunks text automatically based on content. BY_SEPARATOR chunks text based on separators.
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
      preprocessRules: UpdateKnowledgeBaseResponseBodyDataMultimodalTextChunkConfigurationPreprocessRules,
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

export class UpdateKnowledgeBaseResponseBodyDataMultimodalText extends $dara.Model {
  /**
   * @remarks
   * Automatic chunking is used by default. Modifications apply to newly uploaded or reprocessed documents.
   */
  chunkConfiguration?: UpdateKnowledgeBaseResponseBodyDataMultimodalTextChunkConfiguration;
  /**
   * @remarks
   * Default value: 1024. text-embedding-v3 supports 64, 128, 256, 512, 768, and 1024. text-embedding-v4 supports 64, 128, 256, 512, 768, 1024, 1536, and 2048. qwen3.7-text-embedding supports 256, 512, 768, 1024, 1536, 2048, and 2560. qwen3.7-text-embedding-flash supports 256, 512, 768, and 1024. It cannot be modified after creation.
   * 
   * @example
   * 1024
   */
  embeddingDimension?: number;
  /**
   * @remarks
   * Optional in custom mode. If omitted, the default value is text-embedding-v4. Omit this parameter in intelligent mode. It cannot be modified after creation.
   * 
   * @example
   * text-embedding-v4
   */
  embeddingModel?: string;
  static names(): { [key: string]: string } {
    return {
      chunkConfiguration: 'chunkConfiguration',
      embeddingDimension: 'embeddingDimension',
      embeddingModel: 'embeddingModel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chunkConfiguration: UpdateKnowledgeBaseResponseBodyDataMultimodalTextChunkConfiguration,
      embeddingDimension: 'number',
      embeddingModel: 'string',
    };
  }

  validate() {
    if(this.chunkConfiguration && typeof (this.chunkConfiguration as any).validate === 'function') {
      (this.chunkConfiguration as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateKnowledgeBaseResponseBodyDataMultimodalVideo extends $dara.Model {
  /**
   * @remarks
   * Default value: AUTO. Automatically chunks the video based on its content. If you explicitly specify FIXED_DURATION, the video is chunked by a fixed duration, and the last chunk retains the remaining duration.
   * 
   * @example
   * AUTO
   */
  chunkStrategy?: string;
  /**
   * @remarks
   * If omitted, the value is selected by the system. The current default value is 1024. qwen3-vl-embedding supports 256, 512, 768, 1024, 1536, 2048, and 2560. qwen2.5-vl-embedding supports 512, 768, 1024, and 2048. tongyi-embedding-vision-plus supports 64, 128, 256, 512, 1024, and 1152.
   * 
   * @example
   * 1024
   */
  embeddingDimension?: number;
  /**
   * @remarks
   * The embedding model used for video chunk frames. If omitted, the model is selected based on the region of the knowledge base. Select a model available in the current region.
   * 
   * @example
   * qwen3-vl-embedding
   */
  embeddingModel?: string;
  /**
   * @remarks
   * This parameter is required only when chunkStrategy is set to FIXED_DURATION. Valid values are integers from 1 to 600, in seconds. Do not specify this parameter when automatic chunking is used.
   * 
   * @example
   * 6
   */
  segmentSeconds?: number;
  static names(): { [key: string]: string } {
    return {
      chunkStrategy: 'chunkStrategy',
      embeddingDimension: 'embeddingDimension',
      embeddingModel: 'embeddingModel',
      segmentSeconds: 'segmentSeconds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chunkStrategy: 'string',
      embeddingDimension: 'number',
      embeddingModel: 'string',
      segmentSeconds: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateKnowledgeBaseResponseBodyDataMultimodal extends $dara.Model {
  /**
   * @remarks
   * When multimodal is disabled, only DOCUMENT is allowed. When enabled, if this parameter is omitted or an empty array is passed, all four types (DOCUMENT, IMAGE, AUDIO, and VIDEO) are supported by default. If a non-empty array is passed, only the listed types can be uploaded, and duplicates are not allowed. Pass ["DOCUMENT"] to allow only documents, or ["IMAGE"] to allow only independent images. When multimodal is enabled and document upload is allowed, not selecting IMAGE does not affect the extraction and retrieval of embedded images in documents. This setting does not restrict query inputs. The response returns the actual allowed upload types.
   * 
   * @example
   * ["IMAGE","VIDEO"]
   */
  assetTypes?: string[];
  /**
   * @remarks
   * Settings can be configured only when AUDIO upload is allowed. The text embedding model is used after audio transcription. Omit audio when using the default configurations.
   */
  audio?: UpdateKnowledgeBaseResponseBodyDataMultimodalAudio;
  /**
   * @remarks
   * Default value: false. Only the document body is parsed, and images in the document are not extracted separately. If set to true, the processing and retrieval of document illustrations and independent media are supported. It cannot be modified after creation.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  /**
   * @remarks
   * Applies to embedded images in documents and independent images. Omit image when using the default configurations.
   */
  image?: UpdateKnowledgeBaseResponseBodyDataMultimodalImage;
  /**
   * @remarks
   * The text embedding model, dimension, and chunking configuration in custom mode. It can be omitted during creation. This field is not returned in intelligent mode.
   */
  text?: UpdateKnowledgeBaseResponseBodyDataMultimodalText;
  /**
   * @remarks
   * Settings are available only when VIDEO uploads are allowed. Omit video when using the default configurations.
   */
  video?: UpdateKnowledgeBaseResponseBodyDataMultimodalVideo;
  static names(): { [key: string]: string } {
    return {
      assetTypes: 'assetTypes',
      audio: 'audio',
      enabled: 'enabled',
      image: 'image',
      text: 'text',
      video: 'video',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetTypes: { 'type': 'array', 'itemType': 'string' },
      audio: UpdateKnowledgeBaseResponseBodyDataMultimodalAudio,
      enabled: 'boolean',
      image: UpdateKnowledgeBaseResponseBodyDataMultimodalImage,
      text: UpdateKnowledgeBaseResponseBodyDataMultimodalText,
      video: UpdateKnowledgeBaseResponseBodyDataMultimodalVideo,
    };
  }

  validate() {
    if(Array.isArray(this.assetTypes)) {
      $dara.Model.validateArray(this.assetTypes);
    }
    if(this.audio && typeof (this.audio as any).validate === 'function') {
      (this.audio as any).validate();
    }
    if(this.image && typeof (this.image as any).validate === 'function') {
      (this.image as any).validate();
    }
    if(this.text && typeof (this.text as any).validate === 'function') {
      (this.text as any).validate();
    }
    if(this.video && typeof (this.video as any).validate === 'function') {
      (this.video as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateKnowledgeBaseResponseBodyDataSearchConfiguration extends $dara.Model {
  /**
   * @remarks
   * Valid values: KEYWORD for keyword search, VECTOR for vector retrieval, and HYBRID for hybrid search. The request configuration takes precedence over the knowledge base configuration. If neither is configured, HYBRID is used.
   * 
   * @example
   * HYBRID
   */
  mode?: string;
  /**
   * @remarks
   * Specifies the fusion algorithm. Valid values: RRF for reciprocal rank fusion, and WEIGHTED for weighted normalization fusion. This parameter takes effect only when the search mode is HYBRID. Default value: RRF.
   * 
   * @example
   * RRF
   */
  rankAlgorithm?: string;
  /**
   * @remarks
   * Specifies whether to enable reranking by default. This parameter applies to all three search modes. If explicitly specified in the request, the request parameter overrides this configuration. If neither is configured, the default value is false.
   * 
   * @example
   * false
   */
  rerankEnabled?: boolean;
  /**
   * @remarks
   * Specifies the reranking model. Valid values: qwen3-rerank, qwen3.7-text-rerank, gte-rerank-v2, and qwen3-vl-rerank. The request parameter takes precedence over this configuration. If neither is configured, qwen3-rerank is used.
   * 
   * @example
   * qwen3-rerank
   */
  rerankModel?: string;
  /**
   * @remarks
   * Specifies the k parameter for RRF. The value must be greater than 0. Default value: 60.
   * 
   * @example
   * 60
   */
  rrfK?: number;
  /**
   * @remarks
   * Specifies the maximum number of results to return. The maximum value is 100. The request parameter takes precedence over the knowledge base configuration. If neither is configured, 10 is used. The actual number of returned results may be less than this value after permission and published version filtering.
   * 
   * @example
   * 20
   */
  topK?: number;
  /**
   * @remarks
   * Specifies the vector branch weight for the WEIGHTED algorithm. The keyword branch weight is 1 minus this value. Default value: 0.7.
   * 
   * @example
   * 0.7
   */
  vectorWeight?: number;
  static names(): { [key: string]: string } {
    return {
      mode: 'mode',
      rankAlgorithm: 'rankAlgorithm',
      rerankEnabled: 'rerankEnabled',
      rerankModel: 'rerankModel',
      rrfK: 'rrfK',
      topK: 'topK',
      vectorWeight: 'vectorWeight',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mode: 'string',
      rankAlgorithm: 'string',
      rerankEnabled: 'boolean',
      rerankModel: 'string',
      rrfK: 'number',
      topK: 'number',
      vectorWeight: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateKnowledgeBaseResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The valid configuration with parsed default values. This configuration only affects subsequently uploaded or explicitly reprocessed assets.
   * 
   * @deprecated
   */
  chunkConfiguration?: UpdateKnowledgeBaseResponseBodyDataChunkConfiguration;
  /**
   * @remarks
   * The configuration mode selected during creation. AUTO indicates intelligent configuration, and CUSTOM indicates custom configuration. The mode cannot be switched after creation.
   * 
   * @example
   * AUTO
   */
  configurationMode?: string;
  /**
   * @remarks
   * The time in ISO 8601 UTC format.
   * 
   * @example
   * 2026-10-27T02:00:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Product documentation
   * 
   * **if can be null:**
   * true
   */
  description?: string;
  /**
   * @remarks
   * The actual vector dimensions that take effect. Default value: 1024. It cannot be modified after creation.
   * 
   * @example
   * 1024
   * 
   * @deprecated
   */
  embeddingDimension?: number;
  /**
   * @remarks
   * The actual model name that takes effect. It cannot be modified after creation. Default value: text-embedding-v4.
   * 
   * @example
   * text-embedding-v4
   * 
   * @deprecated
   */
  embeddingModel?: string;
  /**
   * @remarks
   * The encryption configuration of the knowledge base. To query the real-time key status, call GetKnowledgeBase.
   */
  encryption?: UpdateKnowledgeBaseResponseBodyDataEncryption;
  /**
   * @remarks
   * The stable knowledge base ID generated by the platform. It is persistently bound to the tenantId and workspaceId. Queries and modifications must verify all three identifiers simultaneously. Access based solely on the ID is not allowed.
   * 
   * @example
   * kb-001
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * The masked error summary when a lifecycle operation fails.
   * 
   * **if can be null:**
   * true
   */
  lastError?: UpdateKnowledgeBaseResponseBodyDataLastError;
  /**
   * @remarks
   * The metadata schema is determined during creation and cannot be modified afterward. It includes configurations for constants or system variables.
   */
  metadataSchema?: UpdateKnowledgeBaseResponseBodyDataMetadataSchema[];
  /**
   * @remarks
   * In intelligent mode, only the multimodal switch enabled and the actual allowed file types assetTypes are returned. In custom mode, text configurations are returned through multimodal.text, and enabled image, audio, and video configurations are returned. When creating a knowledge base, if any of embeddingModel, embeddingDimension, or chunkConfiguration is passed at the top level, the response also returns these three items at the top level. Updates do not change the return location.
   */
  multimodal?: UpdateKnowledgeBaseResponseBodyDataMultimodal;
  /**
   * @remarks
   * The display name of the knowledge base.
   * 
   * @example
   * product-docs
   */
  name?: string;
  /**
   * @remarks
   * The region where the knowledge base is located. This is consistent with the region of the associated workspace and is maintained by the server.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The effective search configuration with parsed platform default values. This configuration can be overridden by a single search request.
   */
  searchConfiguration?: UpdateKnowledgeBaseResponseBodyDataSearchConfiguration;
  /**
   * @remarks
   * You can call the GetKnowledgeBase and ListKnowledgeBases operations to query the creation progress. Creating indicates that the knowledge base is being created. Active indicates that the creation is successful. CreateFailed indicates that the creation failed. The deletion acceptance response may return Deleting, DeleteFailed, or Deleted. After a deletion is accepted, GetKnowledgeBase returns that the resource does not exist, ListKnowledgeBases no longer displays the resource, and the system continues to clean up the resource in the background. For the cause of a creation failure, see lastError.
   * 
   * @example
   * Active
   */
  status?: string;
  /**
   * @remarks
   * The read-only tenant ownership. It is resolved by Magic based on the trusted gateway call identity and bound during creation. It matches the tenant of the workspace to which the resource belongs. Client-specified or modified values are not accepted.
   * 
   * @example
   * 1234567890123456
   */
  tenantId?: string;
  /**
   * @remarks
   * The time in ISO 8601 UTC format.
   * 
   * @example
   * 2026-10-27T02:05:00Z
   */
  updatedAt?: string;
  /**
   * @remarks
   * The AgentCore workspace to which the resource belongs.
   * 
   * @example
   * ws-001
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      chunkConfiguration: 'chunkConfiguration',
      configurationMode: 'configurationMode',
      createdAt: 'createdAt',
      description: 'description',
      embeddingDimension: 'embeddingDimension',
      embeddingModel: 'embeddingModel',
      encryption: 'encryption',
      knowledgeBaseId: 'knowledgeBaseId',
      lastError: 'lastError',
      metadataSchema: 'metadataSchema',
      multimodal: 'multimodal',
      name: 'name',
      regionId: 'regionId',
      searchConfiguration: 'searchConfiguration',
      status: 'status',
      tenantId: 'tenantId',
      updatedAt: 'updatedAt',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chunkConfiguration: UpdateKnowledgeBaseResponseBodyDataChunkConfiguration,
      configurationMode: 'string',
      createdAt: 'string',
      description: 'string',
      embeddingDimension: 'number',
      embeddingModel: 'string',
      encryption: UpdateKnowledgeBaseResponseBodyDataEncryption,
      knowledgeBaseId: 'string',
      lastError: UpdateKnowledgeBaseResponseBodyDataLastError,
      metadataSchema: { 'type': 'array', 'itemType': UpdateKnowledgeBaseResponseBodyDataMetadataSchema },
      multimodal: UpdateKnowledgeBaseResponseBodyDataMultimodal,
      name: 'string',
      regionId: 'string',
      searchConfiguration: UpdateKnowledgeBaseResponseBodyDataSearchConfiguration,
      status: 'string',
      tenantId: 'string',
      updatedAt: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.chunkConfiguration && typeof (this.chunkConfiguration as any).validate === 'function') {
      (this.chunkConfiguration as any).validate();
    }
    if(this.encryption && typeof (this.encryption as any).validate === 'function') {
      (this.encryption as any).validate();
    }
    if(this.lastError && typeof (this.lastError as any).validate === 'function') {
      (this.lastError as any).validate();
    }
    if(Array.isArray(this.metadataSchema)) {
      $dara.Model.validateArray(this.metadataSchema);
    }
    if(this.multimodal && typeof (this.multimodal as any).validate === 'function') {
      (this.multimodal as any).validate();
    }
    if(this.searchConfiguration && typeof (this.searchConfiguration as any).validate === 'function') {
      (this.searchConfiguration as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateKnowledgeBaseResponseBody extends $dara.Model {
  /**
   * @remarks
   * The stable result code.
   * 
   * @example
   * SUCCESS
   */
  code?: string;
  /**
   * @remarks
   * The updated knowledge base details.
   */
  data?: UpdateKnowledgeBaseResponseBodyData;
  /**
   * @remarks
   * The actual HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The description of the data masking result.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request trace ID.
   * 
   * @example
   * 01A00000-0000-0000-0000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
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
      data: UpdateKnowledgeBaseResponseBodyData,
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

