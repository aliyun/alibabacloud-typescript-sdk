// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetKnowledgeBaseResponseBodyDataChunkConfigurationPreprocessRules extends $dara.Model {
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

export class GetKnowledgeBaseResponseBodyDataChunkConfiguration extends $dara.Model {
  /**
   * @remarks
   * Required for BY_HEADING. Valid values: 1 to 6. Headings at or above this level are used as boundaries. Deeper headings are retained in the body text. Overlong sections fall back to paragraph or sentence splitting. Documents without headings fall back to intelligent splitting. This parameter is ignored for other strategies and is validated by the backend based on the strategy.
   * 
   * @example
   * 2
   */
  headingLevel?: number;
  /**
   * @remarks
   * Valid values: 1 to 6000 characters. This value follows the character length metric of EB and is not the number of tokens. If this parameter is omitted, the server-side default value is used.
   * 
   * @example
   * 512
   */
  maxChunkSize?: number;
  /**
   * @remarks
   * Takes effect only for BY_LENGTH. The unit is characters, and the default value is 0. A valid value must be greater than or equal to 0 and less than the valid maxChunkSize, ensuring that the chunk length does not exceed the maximum limit after overlapping. This parameter is ignored for other strategies and is validated by the backend based on the strategy.
   * 
   * @example
   * 40
   */
  overlapSize?: number;
  /**
   * @remarks
   * The text preprocessing rules before chunking.
   */
  preprocessRules?: GetKnowledgeBaseResponseBodyDataChunkConfigurationPreprocessRules;
  /**
   * @remarks
   * Required and non-empty under BY_SEPARATOR. It matches the literal string as a whole without using regular expressions. Ignored for other strategies.
   * 
   * @example
   * \n\n
   */
  separator?: string;
  /**
   * @remarks
   * Returns the saved chunking strategy. AUTO indicates automatic chunking, and BY_SEPARATOR indicates chunking by separator. BY_LENGTH and BY_HEADING are returned only for backward compatibility with historical configurations. Only AUTO and BY_SEPARATOR are accepted when you create or update a configuration in the first phase.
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
      preprocessRules: GetKnowledgeBaseResponseBodyDataChunkConfigurationPreprocessRules,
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

export class GetKnowledgeBaseResponseBodyDataEncryption extends $dara.Model {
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
   * Based on the current key usage probe, the detailed status is returned as AVAILABLE, ACCESS_DENIED, KEY_DISABLED, KEY_PENDING_DELETION, KEY_NOT_FOUND, or DEPENDENCY_UNAVAILABLE. If real-time probing is not performed, the status is PENDING_VERIFICATION.
   * 
   * @example
   * AVAILABLE
   */
  keyStatus?: string;
  /**
   * @remarks
   * Only the masked key ID used for identification is returned.
   * 
   * @example
   * ****b1c2d3
   */
  maskedKeyId?: string;
  /**
   * @remarks
   * NONE indicates that resource-level KMS encryption is disabled. PLATFORM_MANAGED indicates platform-managed encryption. CUSTOMER_MANAGED indicates customer-managed keys.
   * 
   * @example
   * CUSTOMER_MANAGED
   */
  mode?: string;
  /**
   * @remarks
   * Indicates whether protected processing is enabled for the resource. The key is still validated before processing.
   */
  protectedProcessingEnabled?: boolean;
  /**
   * @remarks
   * Indicates whether you are allowed to query the published versions of the knowledge base through existing search endpoints. This is independent of the verification status of the physical encryption of index replicas.
   */
  protectedSearchEnabled?: boolean;
  /**
   * @remarks
   * This field is omitted in NONE mode. UNVERIFIED indicates that the coverage is pending verification. ORIGINALS_ONLY indicates original files. ORIGINALS_AND_PROCESSING indicates original files and processed artifacts. OTS_BASE_TABLES_AND_OSS_BUCKET indicates the default encryption configuration for OTS base tables and OSS buckets.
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

export class GetKnowledgeBaseResponseBodyDataLastError extends $dara.Model {
  /**
   * @remarks
   * The stable product error code. Internal task identifiers, stacks, or storage addresses are not returned.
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

export class GetKnowledgeBaseResponseBodyDataMetadataSchema extends $dara.Model {
  /**
   * @remarks
   * The name of the metadata field for the knowledge base within the workspace. It must be unique within the same schema and cannot occupy system control fields.
   * 
   * This parameter is required.
   * 
   * @example
   * department
   */
  name?: string;
  /**
   * @remarks
   * The type of the field. Valid values: STRING, LONG, DOUBLE, BOOLEAN, and DATETIME. Uploaded and updated string values are parsed by the backend based on this type. Nested objects are not accepted.
   * 
   * This parameter is required.
   * 
   * @example
   * STRING
   */
  type?: string;
  /**
   * @remarks
   * The fixed value or system variable name. The following variables are retained: DOCUMENT_NAME, FILE_TYPE, FILE_SIZE, DOCUMENT_UPLOAD_TIME, SOURCE_TYPE, SOURCE_URI, and SOURCE_MODIFIED_TIME. DOCUMENT_* refers to the original asset in this API operation, and the variable names are retained for EB compatibility.
   * 
   * @example
   * engineering
   */
  value?: string;
  /**
   * @remarks
   * The value mode. CONSTANT indicates a constant: a fixed value is used when the value is not empty, and the value is assigned during upload if not configured. SYSTEM_VARIABLE indicates that the value is generated by the system and cannot be overwritten by users. The value mode cannot be modified after the schema is created.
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

export class GetKnowledgeBaseResponseBodyDataMultimodalImage extends $dara.Model {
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
   * If omitted, it is selected by the system. The current default value is 1024. qwen3-vl-embedding supports 256, 512, 768, 1024, 1536, 2048, and 2560. qwen2.5-vl-embedding supports 512, 768, 1024, and 2048. tongyi-embedding-vision-plus supports 64, 128, 256, 512, 1024, and 1152.
   * 
   * @example
   * 1024
   */
  embeddingDimension?: number;
  /**
   * @remarks
   * The vector model shared by embedded images in documents and standalone images. If omitted, it is selected based on the region where the knowledge base is located. Select a model available in the current region.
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

export class GetKnowledgeBaseResponseBodyDataMultimodalTextChunkConfigurationPreprocessRules extends $dara.Model {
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

export class GetKnowledgeBaseResponseBodyDataMultimodalTextChunkConfiguration extends $dara.Model {
  /**
   * @remarks
   * Takes effect only for BY_HEADING. The heading level ranges from 1 to 6. Headings with a level number less than or equal to this value are used as chunk boundaries.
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
   * Takes effect only for BY_LENGTH. The number of overlapping characters between adjacent chunks. The value must be greater than or equal to 0 and less than maxChunkSize. Default value: 0.
   * 
   * @example
   * 40
   */
  overlapSize?: number;
  /**
   * @remarks
   * The text preprocessing rules before chunking.
   */
  preprocessRules?: GetKnowledgeBaseResponseBodyDataMultimodalTextChunkConfigurationPreprocessRules;
  /**
   * @remarks
   * Required and non-empty under BY_SEPARATOR. It matches the literal string as a whole without using regular expressions. Ignored for other strategies.
   * 
   * @example
   * \n\n
   */
  separator?: string;
  /**
   * @remarks
   * If omitted, the default value is AUTO, which indicates automatic chunking based on content. BY_SEPARATOR indicates chunking by separator.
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
      preprocessRules: GetKnowledgeBaseResponseBodyDataMultimodalTextChunkConfigurationPreprocessRules,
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

export class GetKnowledgeBaseResponseBodyDataMultimodalText extends $dara.Model {
  /**
   * @remarks
   * Automatic chunking is used by default. Modifications apply to newly uploaded or reprocessed documents.
   */
  chunkConfiguration?: GetKnowledgeBaseResponseBodyDataMultimodalTextChunkConfiguration;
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
   * Optional in custom mode. If omitted, the default value is text-embedding-v4. Omit this field in intelligent mode. It cannot be modified after creation.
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
      chunkConfiguration: GetKnowledgeBaseResponseBodyDataMultimodalTextChunkConfiguration,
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

export class GetKnowledgeBaseResponseBodyDataMultimodalVideo extends $dara.Model {
  /**
   * @remarks
   * The default value is AUTO, which automatically chunks the video based on its content. If FIXED_DURATION is explicitly specified, the video is chunked by a fixed duration, and the last chunk retains the remaining duration.
   * 
   * @example
   * AUTO
   */
  chunkStrategy?: string;
  /**
   * @remarks
   * If omitted, it is selected by the system. The current default value is 1024. qwen3-vl-embedding supports 256, 512, 768, 1024, 1536, 2048, and 2560. qwen2.5-vl-embedding supports 512, 768, 1024, and 2048. tongyi-embedding-vision-plus supports 64, 128, 256, 512, 1024, and 1152.
   * 
   * @example
   * 1024
   */
  embeddingDimension?: number;
  /**
   * @remarks
   * The vector model used for video slice frames. If omitted, it is selected based on the region where the knowledge base is located. Select a model available in the current region.
   * 
   * @example
   * qwen3-vl-embedding
   */
  embeddingModel?: string;
  /**
   * @remarks
   * Required only when chunkStrategy is set to FIXED_DURATION. Valid values are integers from 1 to 600, in seconds. Do not specify this parameter when automatic chunking is used.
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

export class GetKnowledgeBaseResponseBodyDataMultimodal extends $dara.Model {
  /**
   * @remarks
   * If omitted or an empty array is passed during creation, all four types (DOCUMENT, IMAGE, AUDIO, and VIDEO) are supported by default. If a non-empty array is passed, only the listed types can be uploaded, and duplicates are not allowed. Pass ["DOCUMENT"] to allow only documents, or ["IMAGE"] to allow only standalone images. When documents are allowed for upload, not selecting IMAGE does not affect the extraction and retrieval of embedded images in documents. This setting does not restrict query input. The response returns the actually allowed upload types.
   * 
   * @example
   * ["IMAGE","VIDEO"]
   */
  assetTypes?: string[];
  /**
   * @remarks
   * Applies to embedded images in documents and standalone images. Omit the image field when using the default configurations.
   */
  image?: GetKnowledgeBaseResponseBodyDataMultimodalImage;
  /**
   * @remarks
   * The text embedding model, dimension, and chunking configuration in custom mode. It can be omitted during creation. This field is not returned in intelligent mode.
   */
  text?: GetKnowledgeBaseResponseBodyDataMultimodalText;
  /**
   * @remarks
   * Settings can be configured only when VIDEO upload is allowed. Omit the video field when using the default configurations.
   */
  video?: GetKnowledgeBaseResponseBodyDataMultimodalVideo;
  static names(): { [key: string]: string } {
    return {
      assetTypes: 'assetTypes',
      image: 'image',
      text: 'text',
      video: 'video',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetTypes: { 'type': 'array', 'itemType': 'string' },
      image: GetKnowledgeBaseResponseBodyDataMultimodalImage,
      text: GetKnowledgeBaseResponseBodyDataMultimodalText,
      video: GetKnowledgeBaseResponseBodyDataMultimodalVideo,
    };
  }

  validate() {
    if(Array.isArray(this.assetTypes)) {
      $dara.Model.validateArray(this.assetTypes);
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

export class GetKnowledgeBaseResponseBodyDataSearchConfiguration extends $dara.Model {
  /**
   * @remarks
   * KEYWORD indicates keyword retrieval, VECTOR indicates vector retrieval, and HYBRID indicates hybrid retrieval. The request configuration takes precedence over the knowledge base configuration. If neither is configured, HYBRID is used.
   * 
   * @example
   * HYBRID
   */
  mode?: string;
  /**
   * @remarks
   * RRF indicates reciprocal rank fusion, and WEIGHTED indicates weighted normalization fusion. This parameter takes effect only for HYBRID. The system default is RRF.
   * 
   * @example
   * RRF
   */
  rankAlgorithm?: string;
  /**
   * @remarks
   * Applies to all three search modes. This configuration is overridden when explicitly specified in the request. If neither is configured, the value is false.
   * 
   * @example
   * false
   */
  rerankEnabled?: boolean;
  /**
   * @remarks
   * Supported models: qwen3-rerank, qwen3.7-text-rerank, gte-rerank-v2, and qwen3-vl-rerank. The request configuration takes precedence over this configuration. If neither is configured, qwen3-rerank is used.
   * 
   * @example
   * qwen3-rerank
   */
  rerankModel?: string;
  /**
   * @remarks
   * The k parameter for RRF. The system default is 60. The value must be greater than 0.
   * 
   * @example
   * 60
   */
  rrfK?: number;
  /**
   * @remarks
   * A maximum of 100 results are returned. The request configuration takes precedence over the knowledge base configuration. If neither is configured, 10 is used. The actual number of results may be less than this value after permission and published version filtering.
   * 
   * @example
   * 20
   */
  topK?: number;
  /**
   * @remarks
   * The vector path weight for WEIGHTED. The system default is 0.7. The keyword path weight is 1 minus this value.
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

export class GetKnowledgeBaseResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Indicates whether asset tags can be set and used for filtering through the tags parameter of SearchKnowledgeBase.
   * 
   * @example
   * true
   */
  assetTagsEnabled?: boolean;
  /**
   * @remarks
   * The valid configuration with default values resolved. This configuration only affects subsequently uploaded or explicitly reprocessed assets.
   * 
   * @deprecated
   */
  chunkConfiguration?: GetKnowledgeBaseResponseBodyDataChunkConfiguration;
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
   * The vector dimensions that actually take effect. Default value: 1024. They cannot be modified after creation.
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
  encryption?: GetKnowledgeBaseResponseBodyDataEncryption;
  /**
   * @remarks
   * The stable knowledge base ID generated by the platform. It is persistently bound to the tenantId and workspaceId. Queries and modifications must verify all three simultaneously. Access based solely on the ID is not allowed.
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
  lastError?: GetKnowledgeBaseResponseBodyDataLastError;
  /**
   * @remarks
   * The metadata field definitions. They are determined upon creation and cannot be modified afterward. They include configurations for constants or system variables.
   */
  metadataSchema?: GetKnowledgeBaseResponseBodyDataMetadataSchema[];
  /**
   * @remarks
   * In intelligent mode, only the actually allowed file types (assetTypes) are returned. In custom mode, text configuration is returned through multimodal.text, and enabled image and video configurations are returned. When creating a multimodal knowledge base, if any of embeddingModel, embeddingDimension, or chunkConfiguration is passed at the top level, the response also returns these three items at the top level. Updates do not change the return location.
   */
  multimodal?: GetKnowledgeBaseResponseBodyDataMultimodal;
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
   * The region of the knowledge base. It matches the region of the associated workspace and is maintained by the server.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The valid search configuration with platform default values resolved. This configuration can be overridden by a single search request.
   */
  searchConfiguration?: GetKnowledgeBaseResponseBodyDataSearchConfiguration;
  /**
   * @remarks
   * You can call GetKnowledgeBase and ListKnowledgeBases to query the creation progress. Creating indicates that the knowledge base is being created. Active indicates that the creation is successful. CreateFailed indicates that the creation failed. The deletion acceptance response may return Deleting, DeleteFailed, or Deleted. After deletion is accepted, GetKnowledgeBase returns that the resource does not exist, ListKnowledgeBases no longer displays the resource, and the backend continues to clean up. For the cause of creation failure, see lastError.
   * 
   * @example
   * Active
   */
  status?: string;
  /**
   * @remarks
   * The read-only tenant ownership. It is resolved by Magic based on the trusted gateway call identity and bound during creation. It matches the tenant of the workspace to which it belongs. Client specification or modification is not accepted.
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
      assetTagsEnabled: 'assetTagsEnabled',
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
      assetTagsEnabled: 'boolean',
      chunkConfiguration: GetKnowledgeBaseResponseBodyDataChunkConfiguration,
      configurationMode: 'string',
      createdAt: 'string',
      description: 'string',
      embeddingDimension: 'number',
      embeddingModel: 'string',
      encryption: GetKnowledgeBaseResponseBodyDataEncryption,
      knowledgeBaseId: 'string',
      lastError: GetKnowledgeBaseResponseBodyDataLastError,
      metadataSchema: { 'type': 'array', 'itemType': GetKnowledgeBaseResponseBodyDataMetadataSchema },
      multimodal: GetKnowledgeBaseResponseBodyDataMultimodal,
      name: 'string',
      regionId: 'string',
      searchConfiguration: GetKnowledgeBaseResponseBodyDataSearchConfiguration,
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

export class GetKnowledgeBaseResponseBody extends $dara.Model {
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
   * The details of the specified knowledge base.
   */
  data?: GetKnowledgeBaseResponseBodyData;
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
      data: GetKnowledgeBaseResponseBodyData,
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

