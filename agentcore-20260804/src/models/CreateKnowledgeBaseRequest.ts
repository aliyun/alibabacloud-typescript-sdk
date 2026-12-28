// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateKnowledgeBaseRequestBodyChunkConfigurationPreprocessRules extends $dara.Model {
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

export class CreateKnowledgeBaseRequestBodyChunkConfiguration extends $dara.Model {
  /**
   * @remarks
   * Required for BY_HEADING, ranging from 1 to 6. Headings with a level less than or equal to this value are used as boundaries. Deeper headings are retained in the body text. Overlong sections fall back to paragraphs or sentences. Documents without headings fall back to intelligent chunking. Ignored for other strategies and validated by the backend based on the strategy.
   * 
   * @example
   * 2
   */
  headingLevel?: number;
  /**
   * @remarks
   * Ranges from 1 to 6000 characters. Uses the character length metric of EB, not the token count. If omitted, the server-side default value is used.
   * 
   * @example
   * 512
   */
  maxChunkSize?: number;
  /**
   * @remarks
   * Takes effect only for BY_LENGTH, in characters. Default value: 0. Valid values must be greater than or equal to 0 and less than the effective maxChunkSize, ensuring the length does not exceed the maximum chunk size after overlapping. Ignored for other strategies and validated by the backend based on the strategy.
   * 
   * @example
   * 40
   */
  overlapSize?: number;
  /**
   * @remarks
   * The text preprocessing rules before chunking.
   */
  preprocessRules?: CreateKnowledgeBaseRequestBodyChunkConfigurationPreprocessRules;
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
   * Returns the saved chunking strategy. AUTO indicates automatic chunking, and BY_SEPARATOR indicates chunking by separator. BY_LENGTH and BY_HEADING are returned only for compatibility with historical configurations. Only AUTO and BY_SEPARATOR are accepted when creating or updating configurations in the initial phase.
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
      preprocessRules: CreateKnowledgeBaseRequestBodyChunkConfigurationPreprocessRules,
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

export class CreateKnowledgeBaseRequestBodyEncryption extends $dara.Model {
  /**
   * @remarks
   * The ID of the KMS instance. Provide this parameter only when you need to explicitly locate the KMS instance to which the bound key belongs.
   * 
   * @example
   * kst-example
   */
  kmsInstanceRef?: string;
  /**
   * @remarks
   * Key ID of the customer-managed key. This parameter is required when you select a customer-managed key. The value must be key ID or ARN of an immutable KMS key in the same account and region.
   * 
   * @example
   * key-example
   */
  kmsKeyId?: string;
  /**
   * @remarks
   * The encryption mode. NONE indicates that resource-level KMS encryption is not enabled, and the default configurations of the shared OSS bucket are used. PLATFORM_MANAGED indicates platform-managed encryption. CUSTOMER_MANAGED indicates customer-managed keys. You can pass the key parameter only in the CUSTOMER_MANAGED mode.
   * 
   * @example
   * NONE
   */
  mode?: string;
  static names(): { [key: string]: string } {
    return {
      kmsInstanceRef: 'kmsInstanceRef',
      kmsKeyId: 'kmsKeyId',
      mode: 'mode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      kmsInstanceRef: 'string',
      kmsKeyId: 'string',
      mode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateKnowledgeBaseRequestBodyMetadataSchema extends $dara.Model {
  /**
   * @remarks
   * The name of the metadata field for the knowledge base in the workspace. It must be unique within the same schema and cannot occupy system-controlled fields.
   * 
   * This parameter is required.
   * 
   * @example
   * department
   */
  name?: string;
  /**
   * @remarks
   * The type of the field. Valid values: STRING, LONG, DOUBLE, BOOLEAN, and DATETIME. Uploaded and updated string values are parsed by the backend according to this type. Nested objects are not accepted.
   * 
   * This parameter is required.
   * 
   * @example
   * STRING
   */
  type?: string;
  /**
   * @remarks
   * The fixed value or system variable name. The following variables are retained: DOCUMENT_NAME, FILE_TYPE, FILE_SIZE, DOCUMENT_UPLOAD_TIME, SOURCE_TYPE, SOURCE_URI, and SOURCE_MODIFIED_TIME. DOCUMENT_* refers to the original asset in this operation, and the variable names are retained for EB compatibility.
   * 
   * @example
   * engineering
   */
  value?: string;
  /**
   * @remarks
   * CONSTANT indicates a constant. If the value is not empty, a fixed value is used. If no value is configured, the value is assigned during upload. SYSTEM_VARIABLE indicates that the value is generated by the system and cannot be overwritten by the customer. The value mode cannot be modified after the schema is created.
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

export class CreateKnowledgeBaseRequestBodyMultimodalAudio extends $dara.Model {
  /**
   * @remarks
   * AUTO slices audio automatically based on speech content. FIXED_DURATION slices audio by fixed duration. Default value: AUTO.
   * 
   * @example
   * FIXED_DURATION
   */
  chunkStrategy?: string;
  /**
   * @remarks
   * An integer from 1 to 600, in seconds. Required only when chunkStrategy is set to FIXED_DURATION. Do not pass this parameter for automatic slicing.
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

export class CreateKnowledgeBaseRequestBodyMultimodalImage extends $dara.Model {
  /**
   * @remarks
   * AUTO allows the system to slice images automatically. SINGLE_IMAGE creates one slice per image. Default value in intelligent mode: AUTO. Default value in custom mode: SINGLE_IMAGE.
   * 
   * @example
   * SINGLE_IMAGE
   */
  chunkStrategy?: string;
  /**
   * @remarks
   * If omitted, the value is selected by the system. Current default value: 1024. qwen3-vl-embedding supports 256, 512, 768, 1024, 1536, 2048, and 2560. qwen2.5-vl-embedding supports 512, 768, 1024, and 2048. tongyi-embedding-vision-plus supports 64, 128, 256, 512, 1024, and 1152.
   * 
   * @example
   * 1024
   */
  embeddingDimension?: number;
  /**
   * @remarks
   * The embedding model shared by embedded images in documents and standalone images. If omitted, the model is selected based on the region of the knowledge base. Select a model available in the current region.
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

export class CreateKnowledgeBaseRequestBodyMultimodalTextChunkConfigurationPreprocessRules extends $dara.Model {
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

export class CreateKnowledgeBaseRequestBodyMultimodalTextChunkConfiguration extends $dara.Model {
  /**
   * @remarks
   * Takes effect only when BY_HEADING is used. The heading level ranges from 1 to 6. Headings with a level number less than or equal to this value are used as chunk boundaries.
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
   * Takes effect only when BY_LENGTH is used. The number of overlapping characters between adjacent chunks. Valid values: greater than or equal to 0 and less than maxChunkSize. Default value: 0.
   * 
   * @example
   * 40
   */
  overlapSize?: number;
  /**
   * @remarks
   * The text preprocessing rules before chunking.
   */
  preprocessRules?: CreateKnowledgeBaseRequestBodyMultimodalTextChunkConfigurationPreprocessRules;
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
   * Default value: AUTO, which chunks text automatically based on content. BY_SEPARATOR chunks text by separator.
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
      preprocessRules: CreateKnowledgeBaseRequestBodyMultimodalTextChunkConfigurationPreprocessRules,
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

export class CreateKnowledgeBaseRequestBodyMultimodalText extends $dara.Model {
  /**
   * @remarks
   * Automatic chunking is used by default. Modifications apply to newly uploaded or reprocessed documents.
   */
  chunkConfiguration?: CreateKnowledgeBaseRequestBodyMultimodalTextChunkConfiguration;
  /**
   * @remarks
   * Default value: 1024. text-embedding-v3 supports 64, 128, 256, 512, 768, and 1024. text-embedding-v4 supports 64, 128, 256, 512, 768, 1024, 1536, and 2048. qwen3.7-text-embedding supports 256, 512, 768, 1024, 1536, 2048, and 2560. qwen3.7-text-embedding-flash supports 256, 512, 768, and 1024. This parameter cannot be modified after creation.
   * 
   * @example
   * 1024
   */
  embeddingDimension?: number;
  /**
   * @remarks
   * Optional in custom mode. Default value: text-embedding-v4. Omit this parameter in intelligent mode. This parameter cannot be modified after creation.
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
      chunkConfiguration: CreateKnowledgeBaseRequestBodyMultimodalTextChunkConfiguration,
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

export class CreateKnowledgeBaseRequestBodyMultimodalVideo extends $dara.Model {
  /**
   * @remarks
   * Default value: AUTO. Slices video automatically based on video content. When explicitly set to FIXED_DURATION, slices video by fixed duration, and the last segment retains the remaining duration.
   * 
   * @example
   * AUTO
   */
  chunkStrategy?: string;
  /**
   * @remarks
   * If omitted, the value is selected by the system. Current default value: 1024. qwen3-vl-embedding supports 256, 512, 768, 1024, 1536, 2048, and 2560. qwen2.5-vl-embedding supports 512, 768, 1024, and 2048. tongyi-embedding-vision-plus supports 64, 128, 256, 512, 1024, and 1152.
   * 
   * @example
   * 1024
   */
  embeddingDimension?: number;
  /**
   * @remarks
   * The embedding model used for video slice frames. If omitted, the model is selected based on the region of the knowledge base. Select a model available in the current region.
   * 
   * @example
   * qwen3-vl-embedding
   */
  embeddingModel?: string;
  /**
   * @remarks
   * Required only when chunkStrategy is set to FIXED_DURATION. An integer from 1 to 600, in seconds. Do not pass this parameter for automatic slicing.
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

export class CreateKnowledgeBaseRequestBodyMultimodal extends $dara.Model {
  /**
   * @remarks
   * When multimodal is not enabled, only DOCUMENT is allowed. When enabled, if this parameter is omitted or an empty array is passed, all four types (DOCUMENT, IMAGE, AUDIO, and VIDEO) are supported by default. If a non-empty array is passed, only the listed types can be uploaded, and duplicates are not allowed. Pass ["DOCUMENT"] to allow only documents, or ["IMAGE"] to allow only standalone images. When multimodal is enabled and document uploads are allowed, omitting IMAGE does not affect the extraction and retrieval of embedded images in documents. This setting does not restrict query inputs. The response returns the actual allowed upload types.
   * 
   * @example
   * ["IMAGE","VIDEO"]
   */
  assetTypes?: string[];
  /**
   * @remarks
   * Settings can be specified only when AUDIO uploads are allowed. The text embedding model is used after audio transcription. Omit the audio parameter to use the default configurations.
   */
  audio?: CreateKnowledgeBaseRequestBodyMultimodalAudio;
  /**
   * @remarks
   * Default value: false. Only the document body is parsed, and images in the document are not extracted separately. If set to true, the processing and retrieval of document illustrations and standalone media are supported. This parameter cannot be modified after creation.
   * 
   * @example
   * false
   */
  enabled?: boolean;
  /**
   * @remarks
   * Applies to embedded images in documents and standalone images. Omit the image parameter to use the default configurations.
   */
  image?: CreateKnowledgeBaseRequestBodyMultimodalImage;
  /**
   * @remarks
   * The text embedding model, dimensions, and chunking configuration in custom mode. This parameter can be omitted during creation. This field is not returned in intelligent mode.
   */
  text?: CreateKnowledgeBaseRequestBodyMultimodalText;
  /**
   * @remarks
   * Settings can be specified only when VIDEO uploads are allowed. Omit the video parameter to use the default configurations.
   */
  video?: CreateKnowledgeBaseRequestBodyMultimodalVideo;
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
      audio: CreateKnowledgeBaseRequestBodyMultimodalAudio,
      enabled: 'boolean',
      image: CreateKnowledgeBaseRequestBodyMultimodalImage,
      text: CreateKnowledgeBaseRequestBodyMultimodalText,
      video: CreateKnowledgeBaseRequestBodyMultimodalVideo,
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

export class CreateKnowledgeBaseRequestBodySearchConfiguration extends $dara.Model {
  /**
   * @remarks
   * The retrieval mode. KEYWORD indicates keyword retrieval, VECTOR indicates vector retrieval, and HYBRID indicates hybrid retrieval. The value specified in the request takes precedence over the knowledge base configuration. If neither is specified, HYBRID is used.
   * 
   * @example
   * HYBRID
   */
  mode?: string;
  /**
   * @remarks
   * The rank fusion algorithm. RRF indicates reciprocal rank fusion, and WEIGHTED indicates weighted normalization fusion. This parameter takes effect only when the search mode is HYBRID. The default value is RRF.
   * 
   * @example
   * RRF
   */
  rankAlgorithm?: string;
  /**
   * @remarks
   * Specifies whether reranking is enabled by default. This parameter applies to all three search modes. The value explicitly specified in the request overrides this configuration. If neither is specified, the default value is false.
   * 
   * @example
   * false
   */
  rerankEnabled?: boolean;
  /**
   * @remarks
   * The reranking model. Supported models include qwen3-rerank, qwen3.7-text-rerank, gte-rerank-v2, and qwen3-vl-rerank. The value specified in the request takes precedence over this configuration. If neither is specified, qwen3-rerank is used.
   * 
   * @example
   * qwen3-rerank
   */
  rerankModel?: string;
  /**
   * @remarks
   * The k parameter for RRF. The default value is 60. The value must be greater than 0.
   * 
   * @example
   * 60
   */
  rrfK?: number;
  /**
   * @remarks
   * The default number of results to return. A maximum of 100 results can be returned. The value specified in the request takes precedence over the knowledge base configuration. If neither is specified, 10 is used. The actual number of returned results may be less than this value after permission and published version filtering.
   * 
   * @example
   * 20
   */
  topK?: number;
  /**
   * @remarks
   * The vector path weight for WEIGHTED fusion. The default value is 0.7. The keyword path weight is 1 minus this value.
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

export class CreateKnowledgeBaseRequestBody extends $dara.Model {
  /**
   * @remarks
   * The valid configuration with parsed default values. Affects only subsequently newly uploaded or explicitly reprocessed assets.
   * 
   * @deprecated
   */
  chunkConfiguration?: CreateKnowledgeBaseRequestBodyChunkConfiguration;
  /**
   * @remarks
   * AUTO allows the system to select the model, dimensions, chunking, and retrieval strategies, and you can specify the multimodal switch, upload type, metadata, and return count. CUSTOM allows you to configure each parameter separately. If omitted, CUSTOM is used. The mode cannot be changed after creation.
   * 
   * @example
   * AUTO
   */
  configurationMode?: string;
  /**
   * @remarks
   * The description of the knowledge base.
   * 
   * @example
   * Product documentation knowledge base
   * 
   * **if can be null:**
   * true
   */
  description?: string;
  /**
   * @remarks
   * If omitted, the default model dimension of 1024 is used. text-embedding-v3 supports 64, 128, 256, 512, 768, and 1024. text-embedding-v4 supports 64, 128, 256, 512, 768, 1024, 1536, and 2048. qwen3.7-text-embedding supports 256, 512, 768, 1024, 1536, 2048, and 2560. qwen3.7-text-embedding-flash supports 256, 512, 768, and 1024. The dimension cannot be modified after creation.
   * 
   * @example
   * 1024
   * 
   * @deprecated
   */
  embeddingDimension?: number;
  /**
   * @remarks
   * Only the listed Model Studio Qwen models are supported. If omitted, text-embedding-v4 is used by default. The model cannot be modified after creation. To change the model, you must rebuild the knowledge base.
   * 
   * @example
   * text-embedding-v4
   * 
   * @deprecated
   */
  embeddingModel?: string;
  /**
   * @remarks
   * The data encryption configuration. When creating a knowledge base, you can choose no encryption, platform-managed encryption, or customer-managed keys. If the encryption parameter is omitted, the default value is NONE, and KMS encryption is not enabled for the knowledge base. The customer-managed key must belong to the same account and region as the workspace.
   */
  encryption?: CreateKnowledgeBaseRequestBodyEncryption;
  /**
   * @remarks
   * Declares the metadata fields that can be used by assets. The schema cannot be modified after creation. If omitted, user metadata is not used.
   */
  metadataSchema?: CreateKnowledgeBaseRequestBodyMetadataSchema[];
  /**
   * @remarks
   * If multimodal is omitted or enabled is false, only document uploads and text queries are supported, and images in documents are ignored. Images, audio, and video can be configured only when enabled is explicitly set to true. When enabled, images in documents are extracted by default, and you can upload documents, images, audio, and video. All four types are also supported if assetTypes is omitted or an empty array is passed. TEXT, IMAGE, AUDIO, and VIDEO queries are not restricted by assetTypes. In intelligent mode, only enabled and assetTypes can be set. In custom mode, you can configure each content type separately by using text, image, audio, and video. The switch, upload types, embedding model, and dimensions cannot be modified after creation.
   */
  multimodal?: CreateKnowledgeBaseRequestBodyMultimodal;
  /**
   * @remarks
   * The name of the knowledge base in the workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * product-docs
   */
  name?: string;
  /**
   * @remarks
   * The default search configuration at the knowledge base level. It takes effect when the corresponding parameters are not specified in the search request and can be modified by calling UpdateKnowledgeBase.
   */
  searchConfiguration?: CreateKnowledgeBaseRequestBodySearchConfiguration;
  static names(): { [key: string]: string } {
    return {
      chunkConfiguration: 'chunkConfiguration',
      configurationMode: 'configurationMode',
      description: 'description',
      embeddingDimension: 'embeddingDimension',
      embeddingModel: 'embeddingModel',
      encryption: 'encryption',
      metadataSchema: 'metadataSchema',
      multimodal: 'multimodal',
      name: 'name',
      searchConfiguration: 'searchConfiguration',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chunkConfiguration: CreateKnowledgeBaseRequestBodyChunkConfiguration,
      configurationMode: 'string',
      description: 'string',
      embeddingDimension: 'number',
      embeddingModel: 'string',
      encryption: CreateKnowledgeBaseRequestBodyEncryption,
      metadataSchema: { 'type': 'array', 'itemType': CreateKnowledgeBaseRequestBodyMetadataSchema },
      multimodal: CreateKnowledgeBaseRequestBodyMultimodal,
      name: 'string',
      searchConfiguration: CreateKnowledgeBaseRequestBodySearchConfiguration,
    };
  }

  validate() {
    if(this.chunkConfiguration && typeof (this.chunkConfiguration as any).validate === 'function') {
      (this.chunkConfiguration as any).validate();
    }
    if(this.encryption && typeof (this.encryption as any).validate === 'function') {
      (this.encryption as any).validate();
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

export class CreateKnowledgeBaseRequest extends $dara.Model {
  /**
   * @remarks
   * The request parameters for creating a knowledge base.
   * 
   * This parameter is required.
   */
  body?: CreateKnowledgeBaseRequestBody;
  /**
   * @remarks
   * The optional idempotency token for the creation request. If provided, it must be a non-empty string with a maximum length of 128 characters. Within the same workspace, the same token and identical request return the original result, while a different request returns IdempotencyConflict. If not provided, each request is processed as a new request, and idempotency across request retries is not guaranteed. Creation with the same name is still subject to the name uniqueness constraint.
   * 
   * @example
   * kb-create-001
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
      body: CreateKnowledgeBaseRequestBody,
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

