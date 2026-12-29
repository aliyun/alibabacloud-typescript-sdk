// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListKnowledgeBasesResponseBodyItemsChunkConfigurationPreprocessRules extends $dara.Model {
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

export class ListKnowledgeBasesResponseBodyItemsChunkConfiguration extends $dara.Model {
  /**
   * @remarks
   * The heading level. This parameter is required for BY_HEADING. Valid values: 1 to 6. Headings at or above this level are used as boundaries. Deeper headings are retained in the body text. Overlong sections fall back to paragraph or sentence chunking. Documents without headings fall back to intelligent chunking. This parameter is ignored for other strategies and validated by the backend based on the strategy.
   * 
   * @example
   * 2
   */
  headingLevel?: number;
  /**
   * @remarks
   * The maximum chunk size in characters. Valid values: 1 to 6000. This value follows the EB character length metric and does not represent the number of tokens. If omitted, the server default value is used.
   * 
   * @example
   * 512
   */
  maxChunkSize?: number;
  /**
   * @remarks
   * The overlap size in characters. This parameter takes effect only for BY_LENGTH. Default value: 0. Valid values: greater than or equal to 0 and less than the effective maxChunkSize. The chunk length after overlapping must not exceed the maximum chunk size. This parameter is ignored for other strategies and validated by the backend based on the strategy.
   * 
   * @example
   * 40
   */
  overlapSize?: number;
  /**
   * @remarks
   * The text preprocessing rules applied before chunking.
   */
  preprocessRules?: ListKnowledgeBasesResponseBodyItemsChunkConfigurationPreprocessRules;
  /**
   * @remarks
   * Required and non-empty when the strategy is BY_SEPARATOR. It matches the literal string as a whole without using regular expressions. It is ignored for other strategies.
   * 
   * @example
   * \n\n
   */
  separator?: string;
  /**
   * @remarks
   * The saved chunking strategy. Valid values:
   * - AUTO: Automatic chunking.
   * - BY_SEPARATOR: Chunking by separator.
   * - BY_LENGTH: Chunking by length. Returned only for backward compatibility with historical configurations.
   * - BY_HEADING: Chunking by heading. Returned only for backward compatibility with historical configurations.
   * Currently, only AUTO and BY_SEPARATOR are accepted when you create or update configurations.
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
      preprocessRules: ListKnowledgeBasesResponseBodyItemsChunkConfigurationPreprocessRules,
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

export class ListKnowledgeBasesResponseBodyItemsEncryption extends $dara.Model {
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
   * The key status returned by the current key probe. Valid values: AVAILABLE, ACCESS_DENIED, KEY_DISABLED, KEY_PENDING_DELETION, KEY_NOT_FOUND, and DEPENDENCY_UNAVAILABLE. If real-time probing is not performed, the value is PENDING_VERIFICATION.
   * 
   * @example
   * AVAILABLE
   */
  keyStatus?: string;
  /**
   * @remarks
   * The masked key ID returned for identification purposes only.
   * 
   * @example
   * ****b1c2d3
   */
  maskedKeyId?: string;
  /**
   * @remarks
   * The encryption mode. Valid values:
   * - NONE: Resource-level KMS encryption is disabled.
   * - PLATFORM_MANAGED: Platform-managed encryption.
   * - CUSTOMER_MANAGED: Customer-managed key encryption.
   * 
   * @example
   * CUSTOMER_MANAGED
   */
  mode?: string;
  /**
   * @remarks
   * Specifies whether protected processing is enabled for the resource. The key is still verified before processing.
   */
  protectedProcessingEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether you can query the published version of the knowledge base through the existing search endpoint. This is independent of the verification status of the physical encryption of the index replica.
   */
  protectedSearchEnabled?: boolean;
  /**
   * @remarks
   * The encryption coverage scope. This field is omitted in NONE mode. Valid values:
   * - UNVERIFIED: Coverage pending verification.
   * - ORIGINALS_ONLY: Original files only.
   * - ORIGINALS_AND_PROCESSING: Original files and processed artifacts.
   * - OTS_BASE_TABLES_AND_OSS_BUCKET: Default encryption configuration for OTS base tables and OSS buckets.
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

export class ListKnowledgeBasesResponseBodyItemsLastError extends $dara.Model {
  /**
   * @remarks
   * The stable product error code. Internal task identifiers, stack traces, and storage addresses are not returned.
   * 
   * @example
   * ProcessingFailed
   */
  code?: string;
  /**
   * @remarks
   * The desensitized error summary that can be displayed to users.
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

export class ListKnowledgeBasesResponseBodyItemsMetadataSchema extends $dara.Model {
  /**
   * @remarks
   * The name of the metadata field for the knowledge base in the workspace. The name must be unique within the same schema and cannot occupy system control fields.
   * 
   * This parameter is required.
   * 
   * @example
   * department
   */
  name?: string;
  /**
   * @remarks
   * The data type of the field. Valid values: STRING, LONG, DOUBLE, BOOLEAN, and DATETIME. The backend parses uploaded and updated string values based on this type. Nested objects are not accepted.
   * 
   * This parameter is required.
   * 
   * @example
   * STRING
   */
  type?: string;
  /**
   * @remarks
   * The fixed value or system variable name. Supported system variables include DOCUMENT_NAME, FILE_TYPE, FILE_SIZE, DOCUMENT_UPLOAD_TIME, SOURCE_TYPE, SOURCE_URI, and SOURCE_MODIFIED_TIME. In this operation, DOCUMENT_* refers to the original asset. The variable names are retained for EB compatibility.
   * 
   * @example
   * engineering
   */
  value?: string;
  /**
   * @remarks
   * The value mode. Valid values: CONSTANT and SYSTEM_VARIABLE. CONSTANT indicates a constant. If the value is not empty, a fixed value is used. If no value is configured, the value is assigned during upload. SYSTEM_VARIABLE indicates that the value is generated by the system and cannot be overridden by users. The value mode cannot be modified after the schema is created.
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

export class ListKnowledgeBasesResponseBodyItemsMultimodalAudio extends $dara.Model {
  /**
   * @remarks
   * The audio chunking strategy. Valid values:
   * - AUTO: Automatically chunks the audio based on speech content.
   * - FIXED_DURATION: Chunks the audio by a fixed duration.
   * Default value: AUTO.
   * 
   * @example
   * FIXED_DURATION
   */
  chunkStrategy?: string;
  /**
   * @remarks
   * The duration of each audio chunk in seconds. Valid values: integers from 1 to 600. This parameter is required only when chunkStrategy is set to FIXED_DURATION. Do not specify this parameter when automatic chunking is used.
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

export class ListKnowledgeBasesResponseBodyItemsMultimodalImage extends $dara.Model {
  /**
   * @remarks
   * AUTO indicates that the system automatically slices images. SINGLE_IMAGE indicates one slice per image. The default value is AUTO in intelligent mode and SINGLE_IMAGE in custom mode.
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
   * The embedding model shared by embedded images in documents and independent images. If omitted, the model is selected based on the region of the knowledge base. Select a model available in the current region.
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

export class ListKnowledgeBasesResponseBodyItemsMultimodalTextChunkConfigurationPreprocessRules extends $dara.Model {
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

export class ListKnowledgeBasesResponseBodyItemsMultimodalTextChunkConfiguration extends $dara.Model {
  /**
   * @remarks
   * Valid only for BY_HEADING. The heading level ranges from 1 to 6. Headings with a level number less than or equal to this value are used as chunk boundaries.
   * 
   * @example
   * 2
   */
  headingLevel?: number;
  /**
   * @remarks
   * The maximum number of characters per chunk ranges from 1 to 6000. Default value: 512.
   * 
   * @example
   * 1024
   */
  maxChunkSize?: number;
  /**
   * @remarks
   * Valid only for BY_LENGTH. The number of overlapping characters between adjacent chunks. The value must be greater than or equal to 0 and less than maxChunkSize. Default value: 0.
   * 
   * @example
   * 40
   */
  overlapSize?: number;
  /**
   * @remarks
   * The text preprocessing rules applied before chunking.
   */
  preprocessRules?: ListKnowledgeBasesResponseBodyItemsMultimodalTextChunkConfigurationPreprocessRules;
  /**
   * @remarks
   * Required and non-empty when the strategy is BY_SEPARATOR. It matches the literal string as a whole without using regular expressions. It is ignored for other strategies.
   * 
   * @example
   * \n\n
   */
  separator?: string;
  /**
   * @remarks
   * If omitted, the default value is AUTO, which chunks content automatically. BY_SEPARATOR indicates chunking by separator.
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
      preprocessRules: ListKnowledgeBasesResponseBodyItemsMultimodalTextChunkConfigurationPreprocessRules,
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

export class ListKnowledgeBasesResponseBodyItemsMultimodalText extends $dara.Model {
  /**
   * @remarks
   * Automatic chunking is used by default. Modifications apply to newly uploaded or reprocessed documents.
   */
  chunkConfiguration?: ListKnowledgeBasesResponseBodyItemsMultimodalTextChunkConfiguration;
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
      chunkConfiguration: ListKnowledgeBasesResponseBodyItemsMultimodalTextChunkConfiguration,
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

export class ListKnowledgeBasesResponseBodyItemsMultimodalVideo extends $dara.Model {
  /**
   * @remarks
   * The video chunking strategy. Valid values:
   * - AUTO: Automatically chunks the video based on content.
   * - FIXED_DURATION: Chunks the video by a fixed duration, with the last chunk retaining the remaining duration.
   * Default value: AUTO.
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
   * The duration of each video chunk in seconds. Valid values: integers from 1 to 600. This parameter is required only when chunkStrategy is set to FIXED_DURATION. Do not specify this parameter when automatic chunking is used.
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

export class ListKnowledgeBasesResponseBodyItemsMultimodal extends $dara.Model {
  /**
   * @remarks
   * When multimodal is disabled, only DOCUMENT is allowed. When multimodal is enabled and this parameter is omitted or an empty array is passed, all four types (DOCUMENT, IMAGE, AUDIO, and VIDEO) are supported by default. If a non-empty array is passed, only the listed types can be uploaded, and duplicates are not allowed. Pass ["DOCUMENT"] to allow only documents, or ["IMAGE"] to allow only independent images. When multimodal is enabled and document upload is allowed, not selecting IMAGE does not affect the extraction and retrieval of embedded images in documents. This setting does not restrict query inputs. The response returns the actual allowed upload types.
   * 
   * @example
   * ["IMAGE","VIDEO"]
   */
  assetTypes?: string[];
  /**
   * @remarks
   * Settings for audio processing. Applicable only when AUDIO uploads are allowed. A text embedding model is used after audio transcription. Omit this field to use the default configurations.
   */
  audio?: ListKnowledgeBasesResponseBodyItemsMultimodalAudio;
  /**
   * @remarks
   * Specifies whether to enable multimodal capabilities. Default value: false. When set to false, only the document body is parsed, and images in the document are not extracted separately. When set to true, the processing and retrieval of document illustrations and independent media are supported. It cannot be modified after creation.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  /**
   * @remarks
   * Applies to both embedded images in documents and independent images. Omit the image parameter when using the default configurations.
   */
  image?: ListKnowledgeBasesResponseBodyItemsMultimodalImage;
  /**
   * @remarks
   * The text embedding model, dimension, and chunking configuration in custom mode. It can be omitted during creation. This field is not returned in intelligent mode.
   */
  text?: ListKnowledgeBasesResponseBodyItemsMultimodalText;
  /**
   * @remarks
   * Settings for video processing. Applicable only when VIDEO uploads are allowed. Omit this field to use the default configurations.
   */
  video?: ListKnowledgeBasesResponseBodyItemsMultimodalVideo;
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
      audio: ListKnowledgeBasesResponseBodyItemsMultimodalAudio,
      enabled: 'boolean',
      image: ListKnowledgeBasesResponseBodyItemsMultimodalImage,
      text: ListKnowledgeBasesResponseBodyItemsMultimodalText,
      video: ListKnowledgeBasesResponseBodyItemsMultimodalVideo,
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

export class ListKnowledgeBasesResponseBodyItemsSearchConfiguration extends $dara.Model {
  /**
   * @remarks
   * The search mode. Valid values:
   * - KEYWORD: Keyword retrieve.
   * - VECTOR: AISearch retrieve.
   * - HYBRID: Hybrid retrieve.
   * The request configuration takes precedence over the knowledge base configuration. If neither is configured, HYBRID is used.
   * 
   * @example
   * HYBRID
   */
  mode?: string;
  /**
   * @remarks
   * The fusion algorithm. Valid values:
   * - RRF: Reciprocal rank fusion.
   * - WEIGHTED: Weighted normalized fusion.
   * This parameter takes effect only for HYBRID search. Default value: RRF.
   * 
   * @example
   * RRF
   */
  rankAlgorithm?: string;
  /**
   * @remarks
   * Specifies whether reranking is enabled by default. This parameter applies to all three search modes. An explicit value in the request overrides this configuration. If neither is configured, the value is false.
   * 
   * @example
   * false
   */
  rerankEnabled?: boolean;
  /**
   * @remarks
   * The reranking model. Valid values: qwen3-rerank, qwen3.7-text-rerank, gte-rerank-v2, and qwen3-vl-rerank. The request configuration takes precedence over this configuration. If neither is configured, qwen3-rerank is used.
   * 
   * @example
   * qwen3-rerank
   */
  rerankModel?: string;
  /**
   * @remarks
   * The k parameter for RRF. The value must be greater than 0. Default value: 60.
   * 
   * @example
   * 60
   */
  rrfK?: number;
  /**
   * @remarks
   * The maximum number of results to return. Valid values: up to 100. The request configuration takes precedence over the knowledge base configuration. If neither is configured, 10 is used. The actual number of results may be less than this value after permission and published version filtering.
   * 
   * @example
   * 20
   */
  topK?: number;
  /**
   * @remarks
   * The vector path weight for WEIGHTED fusion. Default value: 0.7. The keyword path weight is 1 minus this value.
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

export class ListKnowledgeBasesResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The effective configuration with default values resolved. This configuration affects only subsequently uploaded or explicitly reprocessed assets.
   * 
   * @deprecated
   */
  chunkConfiguration?: ListKnowledgeBasesResponseBodyItemsChunkConfiguration;
  /**
   * @remarks
   * The configuration mode selected during creation. AUTO indicates intelligent configuration, and CUSTOM indicates custom configuration. The mode cannot be changed after creation.
   * 
   * @example
   * AUTO
   */
  configurationMode?: string;
  /**
   * @remarks
   * The creation time in ISO 8601 UTC format.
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
   * The vector dimensions that actually take effect. Default value: 1024. It cannot be modified after creation.
   * 
   * @example
   * 1024
   * 
   * @deprecated
   */
  embeddingDimension?: number;
  /**
   * @remarks
   * The name of the model that actually takes effect. It cannot be modified after creation. Default value: text-embedding-v4.
   * 
   * @example
   * text-embedding-v4
   * 
   * @deprecated
   */
  embeddingModel?: string;
  /**
   * @remarks
   * The encryption configuration of the knowledge base. To query the real-time key usage status, call GetKnowledgeBase.
   */
  encryption?: ListKnowledgeBasesResponseBodyItemsEncryption;
  /**
   * @remarks
   * The stable knowledge base ID generated by the platform, which is persistently bound to the tenantId and workspaceId. Queries and modifications must verify all three identifiers simultaneously. Access based solely on the ID is not allowed.
   * 
   * @example
   * kb-001
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * The desensitized error summary when a lifecycle operation fails.
   * 
   * **if can be null:**
   * true
   */
  lastError?: ListKnowledgeBasesResponseBodyItemsLastError;
  /**
   * @remarks
   * The metadata schema determined during creation. It cannot be modified after creation and includes constant or system variable configurations.
   */
  metadataSchema?: ListKnowledgeBasesResponseBodyItemsMetadataSchema[];
  /**
   * @remarks
   * In intelligent mode, only the multimodal switch enabled and the actually allowed file types assetTypes are returned. In custom mode, text configuration is returned through multimodal.text, along with the enabled image, audio, and video configurations. When creating a knowledge base, if any of embeddingModel, embeddingDimension, or chunkConfiguration is passed at the top level, the response also returns these three items at the top level. Updates do not change the return location.
   */
  multimodal?: ListKnowledgeBasesResponseBodyItemsMultimodal;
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
   * The region where the knowledge base is located. This is the same as the region of the workspace and is maintained by the server.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The effective search configuration with platform default values resolved. This configuration can be overridden by a single search request.
   */
  searchConfiguration?: ListKnowledgeBasesResponseBodyItemsSearchConfiguration;
  /**
   * @remarks
   * You can use GetKnowledgeBase and ListKnowledgeBases to query the creation progress: Creating indicates that the knowledge base is being created, Active indicates that the creation is successful, and CreateFailed indicates that the creation failed. A deletion acceptance response may return Deleting, DeleteFailed, or Deleted. After a deletion is accepted, GetKnowledgeBase returns a resource not found error, ListKnowledgeBases no longer displays the resource, and the backend continues the cleanup process. For the cause of a creation failure, see lastError.
   * 
   * @example
   * Active
   */
  status?: string;
  /**
   * @remarks
   * The read-only tenant ownership. It is resolved by Magic based on the trusted gateway call identity and bound during creation, matching the tenant of the associated workspace. It cannot be specified or modified by the client.
   * 
   * @example
   * 1234567890123456
   */
  tenantId?: string;
  /**
   * @remarks
   * The creation time in ISO 8601 UTC format.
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
      chunkConfiguration: ListKnowledgeBasesResponseBodyItemsChunkConfiguration,
      configurationMode: 'string',
      createdAt: 'string',
      description: 'string',
      embeddingDimension: 'number',
      embeddingModel: 'string',
      encryption: ListKnowledgeBasesResponseBodyItemsEncryption,
      knowledgeBaseId: 'string',
      lastError: ListKnowledgeBasesResponseBodyItemsLastError,
      metadataSchema: { 'type': 'array', 'itemType': ListKnowledgeBasesResponseBodyItemsMetadataSchema },
      multimodal: ListKnowledgeBasesResponseBodyItemsMultimodal,
      name: 'string',
      regionId: 'string',
      searchConfiguration: ListKnowledgeBasesResponseBodyItemsSearchConfiguration,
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

export class ListKnowledgeBasesResponseBody extends $dara.Model {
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
   * The actual HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The list of knowledge bases returned on the current page.
   */
  items?: ListKnowledgeBasesResponseBodyItems[];
  /**
   * @remarks
   * The page size used for this request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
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
   * The token used to retrieve the next page of results. Pass the nextToken value from the previous response as is to continue pagination. An empty value indicates the end of pagination.
   * 
   * @example
   * eyJvZmZzZXQiOjIwfQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The request tracking ID.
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
  /**
   * @remarks
   * The total number of knowledge bases in the current workspace. Pagination ends when nextToken is empty.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      httpStatusCode: 'httpStatusCode',
      items: 'items',
      maxResults: 'maxResults',
      message: 'message',
      nextToken: 'nextToken',
      requestId: 'requestId',
      success: 'success',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      httpStatusCode: 'number',
      items: { 'type': 'array', 'itemType': ListKnowledgeBasesResponseBodyItems },
      maxResults: 'number',
      message: 'string',
      nextToken: 'string',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

