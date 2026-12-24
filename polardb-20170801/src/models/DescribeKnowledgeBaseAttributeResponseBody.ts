// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigDefaultStrategyParameters extends $dara.Model {
  /**
   * @remarks
   * The maximum number of tokens in a single chunk.
   * 
   * @example
   * 512
   */
  maxTokens?: number;
  /**
   * @remarks
   * Indicates whether to merge adjacent small chunks under the same heading.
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

export class DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigDefaultStrategy extends $dara.Model {
  /**
   * @remarks
   * The parameters of the default chunking strategy.
   */
  parameters?: DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigDefaultStrategyParameters;
  /**
   * @remarks
   * The type of the default chunking strategy. Valid values: hybrid and hierarchical.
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
      parameters: DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigDefaultStrategyParameters,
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

export class DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesMatch extends $dara.Model {
  /**
   * @remarks
   * The content type. Currently, only table is supported.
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

export class DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesStrategyParameters extends $dara.Model {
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
   * The maximum number of tokens in a single chunk for the matched content.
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

export class DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesStrategy extends $dara.Model {
  /**
   * @remarks
   * The chunking strategy parameters used for the override rule.
   */
  parameters?: DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesStrategyParameters;
  /**
   * @remarks
   * The type of the chunking strategy used after a rule is matched.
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
      parameters: DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesStrategyParameters,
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

export class DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRules extends $dara.Model {
  /**
   * @remarks
   * The match conditions for the override rule.
   */
  match?: DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesMatch;
  /**
   * @remarks
   * The chunking strategy used when a match is successful.
   */
  strategy?: DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesStrategy;
  static names(): { [key: string]: string } {
    return {
      match: 'Match',
      strategy: 'Strategy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      match: DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesMatch,
      strategy: DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRulesStrategy,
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

export class DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfig extends $dara.Model {
  /**
   * @remarks
   * The default chunking strategy. This strategy is used when no rules are matched.
   */
  defaultStrategy?: DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigDefaultStrategy;
  /**
   * @remarks
   * The list of override rules matched in sequence.
   */
  rules?: DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRules[];
  static names(): { [key: string]: string } {
    return {
      defaultStrategy: 'DefaultStrategy',
      rules: 'Rules',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultStrategy: DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigDefaultStrategy,
      rules: { 'type': 'array', 'itemType': DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfigRules },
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

export class DescribeKnowledgeBaseAttributeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of administrator accounts.
   */
  administrators?: string[];
  /**
   * @remarks
   * The number of associated AI applications.
   * 
   * @example
   * 2
   */
  bindingAppCount?: number;
  /**
   * @remarks
   * The creation time. The time is displayed in ISO 8601 format in UTC (YYYY-MM-DDTHH:mm:ssZ).
   * 
   * @example
   * 2020-08-14T05:58:42Z
   */
  creationTime?: string;
  /**
   * @remarks
   * The description of the knowledge base.
   * 
   * @example
   * testDesc
   */
  description?: string;
  /**
   * @remarks
   * The vector dimensions.
   * 
   * @example
   * 1536
   */
  embeddingDimension?: number;
  /**
   * @remarks
   * The name of the embedding model.
   * 
   * @example
   * text-embedding-v4
   */
  embeddingModel?: string;
  /**
   * @remarks
   * The index mode. Valid values: shared (shared index) and dedicated (dedicated index).
   * 
   * @example
   * dedicated
   */
  indexMode?: string;
  /**
   * @remarks
   * Indicates whether the space chunking strategy is inherited.
   */
  inheritSpaceStrategy?: boolean;
  /**
   * @remarks
   * The unique identifier of the knowledge base.
   * 
   * @example
   * pkb-xxxxx
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * The type of the knowledge base. Valid values: PUBLIC and PERSONAL.
   * 
   * @example
   * PUBLIC
   */
  knowledgeBaseType?: string;
  /**
   * @remarks
   * The ID of the knowledge space.
   * 
   * @example
   * pks-xxxxxx
   */
  knowledgeSpaceId?: string;
  /**
   * @remarks
   * The name of the knowledge base.
   * 
   * @example
   * testName
   */
  name?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * E56531A4-E552-40BA-9C58-137B80******
   */
  requestId?: string;
  /**
   * @remarks
   * The name of the reranking model.
   * 
   * @example
   * qwen3-vl-rerank
   */
  rerankModel?: string;
  /**
   * @remarks
   * The search mode. Valid values:
   * * balanced (default)
   * * precise
   * * semantic
   * * knn
   * * rrf
   * 
   * @example
   * balanced
   */
  searchMode?: string;
  /**
   * @remarks
   * The number of shards.
   * 
   * @example
   * 15
   */
  shardCount?: number;
  /**
   * @remarks
   * The default chunking strategy for the knowledge base. This parameter is empty when the space configuration is inherited.
   */
  shardingStrategyConfig?: DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfig;
  /**
   * @remarks
   * Specifies whether source deletion synchronization is enabled.
   * 
   * @example
   * false
   */
  sourceDeleteSyncEnabled?: boolean;
  /**
   * @remarks
   * Indicates whether staging audit is enabled.
   */
  stagingEnabled?: boolean;
  /**
   * @remarks
   * The status.
   * 
   * @example
   * Activation
   */
  status?: string;
  /**
   * @remarks
   * The total number of documents.
   * 
   * @example
   * 1
   */
  totalDocs?: number;
  /**
   * @remarks
   * The total size in bytes.
   * 
   * @example
   * 318881
   */
  totalSizeBytes?: number;
  static names(): { [key: string]: string } {
    return {
      administrators: 'Administrators',
      bindingAppCount: 'BindingAppCount',
      creationTime: 'CreationTime',
      description: 'Description',
      embeddingDimension: 'EmbeddingDimension',
      embeddingModel: 'EmbeddingModel',
      indexMode: 'IndexMode',
      inheritSpaceStrategy: 'InheritSpaceStrategy',
      knowledgeBaseId: 'KnowledgeBaseId',
      knowledgeBaseType: 'KnowledgeBaseType',
      knowledgeSpaceId: 'KnowledgeSpaceId',
      name: 'Name',
      requestId: 'RequestId',
      rerankModel: 'RerankModel',
      searchMode: 'SearchMode',
      shardCount: 'ShardCount',
      shardingStrategyConfig: 'ShardingStrategyConfig',
      sourceDeleteSyncEnabled: 'SourceDeleteSyncEnabled',
      stagingEnabled: 'StagingEnabled',
      status: 'Status',
      totalDocs: 'TotalDocs',
      totalSizeBytes: 'TotalSizeBytes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      administrators: { 'type': 'array', 'itemType': 'string' },
      bindingAppCount: 'number',
      creationTime: 'string',
      description: 'string',
      embeddingDimension: 'number',
      embeddingModel: 'string',
      indexMode: 'string',
      inheritSpaceStrategy: 'boolean',
      knowledgeBaseId: 'string',
      knowledgeBaseType: 'string',
      knowledgeSpaceId: 'string',
      name: 'string',
      requestId: 'string',
      rerankModel: 'string',
      searchMode: 'string',
      shardCount: 'number',
      shardingStrategyConfig: DescribeKnowledgeBaseAttributeResponseBodyShardingStrategyConfig,
      sourceDeleteSyncEnabled: 'boolean',
      stagingEnabled: 'boolean',
      status: 'string',
      totalDocs: 'number',
      totalSizeBytes: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.administrators)) {
      $dara.Model.validateArray(this.administrators);
    }
    if(this.shardingStrategyConfig && typeof (this.shardingStrategyConfig as any).validate === 'function') {
      (this.shardingStrategyConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

