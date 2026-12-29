// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateKnowledgeBaseRequestBodyChunkConfigurationPreprocessRules extends $dara.Model {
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

export class UpdateKnowledgeBaseRequestBodyChunkConfiguration extends $dara.Model {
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
   * The maximum number of characters per chunk, ranging from 1 to 6000. This value follows the character length metric of EB and is not the token count. If omitted, the server-side default value is used.
   * 
   * @example
   * 512
   */
  maxChunkSize?: number;
  /**
   * @remarks
   * Takes effect only when the strategy is BY_LENGTH. The unit is characters. Default value: 0. Valid values must be greater than or equal to 0 and less than the valid maxChunkSize, ensuring that the chunk length does not exceed the maximum limit after overlapping. Ignored for other strategies and validated by the backend based on the strategy.
   * 
   * @example
   * 40
   */
  overlapSize?: number;
  /**
   * @remarks
   * The text preprocessing rules applied before chunking.
   */
  preprocessRules?: UpdateKnowledgeBaseRequestBodyChunkConfigurationPreprocessRules;
  /**
   * @remarks
   * Required and cannot be empty when the strategy is BY_SEPARATOR. Matches the literal string as a whole without using regular expressions. Ignored for other strategies.
   * 
   * @example
   * \n\n
   */
  separator?: string;
  /**
   * @remarks
   * Returns the saved chunking strategy. AUTO indicates automatic chunking, and BY_SEPARATOR indicates chunking by separator. BY_LENGTH and BY_HEADING are returned only for backward compatibility with historical configurations. Only AUTO and BY_SEPARATOR are accepted when creating or updating configurations in the first phase.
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
      preprocessRules: UpdateKnowledgeBaseRequestBodyChunkConfigurationPreprocessRules,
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

export class UpdateKnowledgeBaseRequestBodyMultimodalAudio extends $dara.Model {
  /**
   * @remarks
   * AUTO chunks audio automatically based on speech content. FIXED_DURATION chunks audio by a fixed duration. If omitted, the current chunking strategy is retained.
   * 
   * @example
   * FIXED_DURATION
   */
  chunkStrategy?: string;
  /**
   * @remarks
   * The duration of each audio chunk, in seconds. Valid values: integers from 1 to 600. This parameter must be specified when switching to FIXED_DURATION. If the current strategy is already FIXED_DURATION, this parameter can be modified independently. This parameter cannot be specified when AUTO is used.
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

export class UpdateKnowledgeBaseRequestBodyMultimodalImage extends $dara.Model {
  /**
   * @remarks
   * AUTO allows the system to chunk images automatically. SINGLE_IMAGE creates one chunk per image.
   * 
   * @example
   * SINGLE_IMAGE
   */
  chunkStrategy?: string;
  static names(): { [key: string]: string } {
    return {
      chunkStrategy: 'chunkStrategy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chunkStrategy: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateKnowledgeBaseRequestBodyMultimodalTextChunkConfigurationPreprocessRules extends $dara.Model {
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

export class UpdateKnowledgeBaseRequestBodyMultimodalTextChunkConfiguration extends $dara.Model {
  /**
   * @remarks
   * Takes effect only when the strategy is BY_HEADING. The heading level ranges from 1 to 6. Headings with a level number less than or equal to this value are used as chunk boundaries.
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
   * Takes effect only when the strategy is BY_LENGTH. The number of overlapping characters between adjacent chunks. Valid values: greater than or equal to 0 and less than maxChunkSize. Default value: 0.
   * 
   * @example
   * 40
   */
  overlapSize?: number;
  /**
   * @remarks
   * The text preprocessing rules applied before chunking.
   */
  preprocessRules?: UpdateKnowledgeBaseRequestBodyMultimodalTextChunkConfigurationPreprocessRules;
  /**
   * @remarks
   * Required and cannot be empty when the strategy is BY_SEPARATOR. Matches the literal string as a whole without using regular expressions. Ignored for other strategies.
   * 
   * @example
   * \n\n
   */
  separator?: string;
  /**
   * @remarks
   * Defaults to AUTO if omitted, which chunks content automatically. BY_SEPARATOR indicates chunking by separator.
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
      preprocessRules: UpdateKnowledgeBaseRequestBodyMultimodalTextChunkConfigurationPreprocessRules,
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

export class UpdateKnowledgeBaseRequestBodyMultimodalText extends $dara.Model {
  /**
   * @remarks
   * The default chunking configuration for documents. Can be modified only in custom mode.
   */
  chunkConfiguration?: UpdateKnowledgeBaseRequestBodyMultimodalTextChunkConfiguration;
  static names(): { [key: string]: string } {
    return {
      chunkConfiguration: 'chunkConfiguration',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chunkConfiguration: UpdateKnowledgeBaseRequestBodyMultimodalTextChunkConfiguration,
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

export class UpdateKnowledgeBaseRequestBodyMultimodalVideo extends $dara.Model {
  /**
   * @remarks
   * AUTO chunks video automatically based on video content. FIXED_DURATION chunks video by a fixed duration. If omitted, the current chunking strategy is retained.
   * 
   * @example
   * FIXED_DURATION
   */
  chunkStrategy?: string;
  /**
   * @remarks
   * The duration of each audio chunk, in seconds. Valid values: integers from 1 to 600. This parameter must be specified when switching to FIXED_DURATION. If the current strategy is already FIXED_DURATION, this parameter can be modified independently. This parameter cannot be specified when AUTO is used.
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

export class UpdateKnowledgeBaseRequestBodyMultimodal extends $dara.Model {
  /**
   * @remarks
   * The audio chunking strategy or duration can be modified only when the assetTypes of the knowledge base includes AUDIO.
   */
  audio?: UpdateKnowledgeBaseRequestBodyMultimodalAudio;
  /**
   * @remarks
   * Modifies the chunking strategy for inline and standalone images in documents.
   */
  image?: UpdateKnowledgeBaseRequestBodyMultimodalImage;
  /**
   * @remarks
   * Modifies the default text chunking configuration for documents.
   */
  text?: UpdateKnowledgeBaseRequestBodyMultimodalText;
  /**
   * @remarks
   * The video chunking strategy or duration can be modified only when the assetTypes of the knowledge base includes VIDEO.
   */
  video?: UpdateKnowledgeBaseRequestBodyMultimodalVideo;
  static names(): { [key: string]: string } {
    return {
      audio: 'audio',
      image: 'image',
      text: 'text',
      video: 'video',
    };
  }

  static types(): { [key: string]: any } {
    return {
      audio: UpdateKnowledgeBaseRequestBodyMultimodalAudio,
      image: UpdateKnowledgeBaseRequestBodyMultimodalImage,
      text: UpdateKnowledgeBaseRequestBodyMultimodalText,
      video: UpdateKnowledgeBaseRequestBodyMultimodalVideo,
    };
  }

  validate() {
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

export class UpdateKnowledgeBaseRequestBodySearchConfiguration extends $dara.Model {
  /**
   * @remarks
   * KEYWORD indicates keyword retrieval, VECTOR indicates vector retrieval, and HYBRID indicates hybrid retrieval. The request parameter takes precedence over the knowledge base configuration. If neither is configured, HYBRID is used.
   * 
   * @example
   * HYBRID
   */
  mode?: string;
  /**
   * @remarks
   * The fusion algorithm. RRF indicates reciprocal rank fusion, and WEIGHTED indicates weighted normalization fusion. This parameter takes effect only in HYBRID mode. The default value is RRF.
   * 
   * @example
   * RRF
   */
  rankAlgorithm?: string;
  /**
   * @remarks
   * Specifies whether reranking is enabled by default. This applies to all three search modes. An explicit value in the request overrides this configuration. If neither is configured, the default value is false.
   * 
   * @example
   * false
   */
  rerankEnabled?: boolean;
  /**
   * @remarks
   * The reranking model. Supported models include qwen3-rerank, qwen3.7-text-rerank, gte-rerank-v2, and qwen3-vl-rerank. The request parameter takes precedence over this configuration. If neither is configured, qwen3-rerank is used.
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
   * The maximum number of results to return is 100. The request parameter takes precedence over the knowledge base configuration. If neither is configured, 10 is used. The actual number of results may be less than this value after filtering by permissions and published versions.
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

export class UpdateKnowledgeBaseRequestBody extends $dara.Model {
  /**
   * @remarks
   * The valid configuration with parsed default values. This configuration affects only subsequently newly uploaded or explicitly reprocessed assets.
   * 
   * @deprecated
   */
  chunkConfiguration?: UpdateKnowledgeBaseRequestBodyChunkConfiguration;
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
   * Can be modified only in custom mode (CUSTOM). Use multimodal.text.chunkConfiguration to set text chunking rules, multimodal.image.chunkStrategy to set the image chunking strategy, and the chunkStrategy and segmentSeconds parameters under multimodal.audio or multimodal.video to set the audio or video chunking strategy and duration.
   */
  multimodal?: UpdateKnowledgeBaseRequestBodyMultimodal;
  /**
   * @remarks
   * The updated name of the knowledge base.
   * 
   * @example
   * product-docs-v2
   */
  name?: string;
  /**
   * @remarks
   * Updates the default search configuration at the knowledge base level, which takes effect immediately for subsequent search requests. If omitted, the configuration remains unchanged.
   */
  searchConfiguration?: UpdateKnowledgeBaseRequestBodySearchConfiguration;
  static names(): { [key: string]: string } {
    return {
      chunkConfiguration: 'chunkConfiguration',
      description: 'description',
      multimodal: 'multimodal',
      name: 'name',
      searchConfiguration: 'searchConfiguration',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chunkConfiguration: UpdateKnowledgeBaseRequestBodyChunkConfiguration,
      description: 'string',
      multimodal: UpdateKnowledgeBaseRequestBodyMultimodal,
      name: 'string',
      searchConfiguration: UpdateKnowledgeBaseRequestBodySearchConfiguration,
    };
  }

  validate() {
    if(this.chunkConfiguration && typeof (this.chunkConfiguration as any).validate === 'function') {
      (this.chunkConfiguration as any).validate();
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

export class UpdateKnowledgeBaseRequest extends $dara.Model {
  /**
   * @remarks
   * Provide at least one field to be updated. Fields that are not provided remain unchanged. You can pass an empty string to the description field to clear the description, or omit it to keep the description unchanged.
   * 
   * This parameter is required.
   */
  body?: UpdateKnowledgeBaseRequestBody;
  /**
   * @remarks
   * Optional. For the same knowledge base, a retry with the same clientToken and identical update content returns the accepted result without performing the modification again. If the content is different, an IdempotencyConflict error is returned.
   * 
   * @example
   * kb-update-001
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
      body: UpdateKnowledgeBaseRequestBody,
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

