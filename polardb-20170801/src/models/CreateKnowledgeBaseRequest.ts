// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategyParameters extends $dara.Model {
  /**
   * @remarks
   * The maximum number of tokens in a single chunk. The value must be a positive integer.
   * 
   * @example
   * 512
   */
  maxTokens?: number;
  /**
   * @remarks
   * Specifies whether to merge adjacent small chunks under the same heading.
   * 
   * @example
   * true
   */
  mergePeers?: boolean;
  static names(): { [key: string]: string } {
    return {
      maxTokens: 'MaxTokens',
      mergePeers: 'MergePeers',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxTokens: 'number',
      mergePeers: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategy extends $dara.Model {
  /**
   * @remarks
   * The parameters of the default chunking strategy. MaxTokens and MergePeers can be specified only when Type is set to hybrid.
   */
  parameters?: CreateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategyParameters;
  /**
   * @remarks
   * This parameter is required when DefaultStrategy is passed. Valid values: hybrid and hierarchical.
   * 
   * @example
   * hybrid
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      parameters: 'Parameters',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      parameters: CreateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategyParameters,
      type: 'string',
    };
  }

  validate() {
    if(this.parameters && typeof (this.parameters as any).validate === 'function') {
      (this.parameters as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateKnowledgeBaseRequestShardingStrategyConfigRulesMatch extends $dara.Model {
  /**
   * @remarks
   * This parameter is required when Match is passed. Currently, only table is supported.
   * 
   * @example
   * table
   */
  contentType?: string;
  static names(): { [key: string]: string } {
    return {
      contentType: 'ContentType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateKnowledgeBaseRequestShardingStrategyConfigRulesStrategyParameters extends $dara.Model {
  /**
   * @remarks
   * The Markdown table processing mode. Valid values: auto, on, and off.
   * 
   * @example
   * auto
   */
  markdownTables?: string;
  /**
   * @remarks
   * The maximum number of tokens in a single chunk of the matched content. The value must be a positive integer.
   * 
   * @example
   * 512
   */
  maxTokens?: number;
  static names(): { [key: string]: string } {
    return {
      markdownTables: 'MarkdownTables',
      maxTokens: 'MaxTokens',
    };
  }

  static types(): { [key: string]: any } {
    return {
      markdownTables: 'string',
      maxTokens: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateKnowledgeBaseRequestShardingStrategyConfigRulesStrategy extends $dara.Model {
  /**
   * @remarks
   * The chunking strategy parameters of the override rule. MaxTokens can be specified only when Type is set to hybrid. MarkdownTables supports auto, on, or off.
   */
  parameters?: CreateKnowledgeBaseRequestShardingStrategyConfigRulesStrategyParameters;
  /**
   * @remarks
   * This parameter is required when Strategy is passed. Valid values: hybrid and hierarchical.
   * 
   * @example
   * hierarchical
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      parameters: 'Parameters',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      parameters: CreateKnowledgeBaseRequestShardingStrategyConfigRulesStrategyParameters,
      type: 'string',
    };
  }

  validate() {
    if(this.parameters && typeof (this.parameters as any).validate === 'function') {
      (this.parameters as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateKnowledgeBaseRequestShardingStrategyConfigRules extends $dara.Model {
  /**
   * @remarks
   * This parameter is required when a rule is passed. Matches table content by content type equivalence.
   */
  match?: CreateKnowledgeBaseRequestShardingStrategyConfigRulesMatch;
  /**
   * @remarks
   * This parameter is required when a rule is passed. This strategy is used after a successful match.
   */
  strategy?: CreateKnowledgeBaseRequestShardingStrategyConfigRulesStrategy;
  static names(): { [key: string]: string } {
    return {
      match: 'Match',
      strategy: 'Strategy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      match: CreateKnowledgeBaseRequestShardingStrategyConfigRulesMatch,
      strategy: CreateKnowledgeBaseRequestShardingStrategyConfigRulesStrategy,
    };
  }

  validate() {
    if(this.match && typeof (this.match as any).validate === 'function') {
      (this.match as any).validate();
    }
    if(this.strategy && typeof (this.strategy as any).validate === 'function') {
      (this.strategy as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateKnowledgeBaseRequestShardingStrategyConfig extends $dara.Model {
  /**
   * @remarks
   * This parameter is required when ShardingStrategyConfig is passed. This strategy is used when no rules are hit.
   */
  defaultStrategy?: CreateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategy;
  /**
   * @remarks
   * The list of optional override rules. Currently, up to one rule is supported. Each rule must specify both Match and Strategy.
   */
  rules?: CreateKnowledgeBaseRequestShardingStrategyConfigRules[];
  static names(): { [key: string]: string } {
    return {
      defaultStrategy: 'DefaultStrategy',
      rules: 'Rules',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultStrategy: CreateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategy,
      rules: { 'type': 'array', 'itemType': CreateKnowledgeBaseRequestShardingStrategyConfigRules },
    };
  }

  validate() {
    if(this.defaultStrategy && typeof (this.defaultStrategy as any).validate === 'function') {
      (this.defaultStrategy as any).validate();
    }
    if(Array.isArray(this.rules)) {
      $dara.Model.validateArray(this.rules);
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
   * The JSON string array of the external_id of PAS administrator accounts. A public knowledge base supports up to 100 administrators, and a personal knowledge base supports up to 1 administrator who becomes the owner. This parameter is required when staging is enabled. Requires PolarRAG 1.0.15 or later.
   * 
   * @example
   * ["alice"]
   */
  administrators?: string;
  /**
   * @remarks
   * The description of the knowledge base.
   * 
   * @example
   * testkbDesc
   */
  description?: string;
  /**
   * @remarks
   * The vector dimensions of the dedicated knowledge base. The value must be a dimension supported by the selected embedding model.
   * 
   * @example
   * 1024
   */
  embeddingDimension?: number;
  /**
   * @remarks
   * The embedding model used by the dedicated knowledge base. If this parameter is omitted, the configuration of the knowledge space is inherited.
   * 
   * @example
   * qwen3.7-text-embedding
   */
  embeddingModel?: string;
  /**
   * @remarks
   * The index mode. Valid values: shared and dedicated. The shared value indicates a shared index, and the dedicated value indicates a dedicated index. Default value: shared. A dedicated index requires PolarRAG 1.0.16 or later.
   * 
   * @example
   * dedicated
   */
  indexMode?: string;
  /**
   * @remarks
   * The type of the knowledge base. Valid values: PERSONAL and PUBLIC.
   * 
   * @example
   * PUBLIC
   */
  knowledgeBaseType?: string;
  /**
   * @remarks
   * The unique identifier of the knowledge space.
   * 
   * This parameter is required.
   * 
   * @example
   * pks-xxxxxx
   */
  knowledgeSpaceId?: string;
  /**
   * @remarks
   * The name of the knowledge base.
   * 
   * This parameter is required.
   * 
   * @example
   * testkb
   */
  name?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The rerank model used by the dedicated knowledge base. If this parameter is omitted, the configuration of the knowledge space is used.
   * 
   * @example
   * qwen3-vl-rerank
   */
  rerankModel?: string;
  /**
   * @remarks
   * The search mode. Valid values:
   * * balanced: Uses the balanced mode. This is the default value.
   * * precise: Uses the precise mode.
   * * semantic: Uses the semantic mode.
   * * knn: Uses the KNN mode.
   * * rrf: Uses the RRF fusion mode.
   * 
   * @example
   * balanced
   */
  searchMode?: string;
  /**
   * @remarks
   * The default chunking strategy configuration of the knowledge base. If this parameter is omitted, the strategy of the knowledge space is inherited. Simple strategies and composite strategies matched by content type are supported. Requires PolarRAG 1.0.16 or later.
   * 
   * @example
   * {"DefaultStrategy":{"Type":"hybrid"}}
   */
  shardingStrategyConfig?: CreateKnowledgeBaseRequestShardingStrategyConfig;
  /**
   * @remarks
   * Specifies whether to enable source deletion synchronization.
   * 
   * @example
   * false
   */
  sourceDeleteSyncEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to enable staging review. After this feature is enabled, newly uploaded and synchronized documents can be retrieved only after they are reviewed and published. An administrator is required. Requires PolarRAG 1.0.15 or later.
   * 
   * @example
   * false
   */
  stagingEnabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      administrators: 'Administrators',
      description: 'Description',
      embeddingDimension: 'EmbeddingDimension',
      embeddingModel: 'EmbeddingModel',
      indexMode: 'IndexMode',
      knowledgeBaseType: 'KnowledgeBaseType',
      knowledgeSpaceId: 'KnowledgeSpaceId',
      name: 'Name',
      regionId: 'RegionId',
      rerankModel: 'RerankModel',
      searchMode: 'SearchMode',
      shardingStrategyConfig: 'ShardingStrategyConfig',
      sourceDeleteSyncEnabled: 'SourceDeleteSyncEnabled',
      stagingEnabled: 'StagingEnabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      administrators: 'string',
      description: 'string',
      embeddingDimension: 'number',
      embeddingModel: 'string',
      indexMode: 'string',
      knowledgeBaseType: 'string',
      knowledgeSpaceId: 'string',
      name: 'string',
      regionId: 'string',
      rerankModel: 'string',
      searchMode: 'string',
      shardingStrategyConfig: CreateKnowledgeBaseRequestShardingStrategyConfig,
      sourceDeleteSyncEnabled: 'boolean',
      stagingEnabled: 'boolean',
    };
  }

  validate() {
    if(this.shardingStrategyConfig && typeof (this.shardingStrategyConfig as any).validate === 'function') {
      (this.shardingStrategyConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

