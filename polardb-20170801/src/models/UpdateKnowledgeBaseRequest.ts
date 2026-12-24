// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategyParameters extends $dara.Model {
  /**
   * @remarks
   * The maximum number of tokens per chunk. The value must be a positive integer.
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

export class UpdateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategy extends $dara.Model {
  /**
   * @remarks
   * The default chunking strategy parameters. You can specify MaxTokens and MergePeers only when Type is set to hybrid.
   */
  parameters?: UpdateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategyParameters;
  /**
   * @remarks
   * Required when DefaultStrategy is provided. Valid values: hybrid and hierarchical.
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
      parameters: UpdateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategyParameters,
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

export class UpdateKnowledgeBaseRequestShardingStrategyConfigRulesMatch extends $dara.Model {
  /**
   * @remarks
   * Required when Match is provided. Currently, only table is supported.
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

export class UpdateKnowledgeBaseRequestShardingStrategyConfigRulesStrategyParameters extends $dara.Model {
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
   * The maximum number of tokens per chunk for matched content. The value must be a positive integer.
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

export class UpdateKnowledgeBaseRequestShardingStrategyConfigRulesStrategy extends $dara.Model {
  /**
   * @remarks
   * The chunking strategy parameters for the override rule. You can specify MaxTokens only when Type is set to hybrid. Valid values for MarkdownTables: auto, on, and off.
   */
  parameters?: UpdateKnowledgeBaseRequestShardingStrategyConfigRulesStrategyParameters;
  /**
   * @remarks
   * Required when Strategy is provided. Valid values: hybrid and hierarchical.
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
      parameters: UpdateKnowledgeBaseRequestShardingStrategyConfigRulesStrategyParameters,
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

export class UpdateKnowledgeBaseRequestShardingStrategyConfigRules extends $dara.Model {
  /**
   * @remarks
   * Required when a rule is provided. Matches table content based on exact match of the content type.
   */
  match?: UpdateKnowledgeBaseRequestShardingStrategyConfigRulesMatch;
  /**
   * @remarks
   * Required when a rule is provided. This strategy is used after a successful match.
   */
  strategy?: UpdateKnowledgeBaseRequestShardingStrategyConfigRulesStrategy;
  static names(): { [key: string]: string } {
    return {
      match: 'Match',
      strategy: 'Strategy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      match: UpdateKnowledgeBaseRequestShardingStrategyConfigRulesMatch,
      strategy: UpdateKnowledgeBaseRequestShardingStrategyConfigRulesStrategy,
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

export class UpdateKnowledgeBaseRequestShardingStrategyConfig extends $dara.Model {
  /**
   * @remarks
   * Required when ShardingStrategyConfig is provided. This strategy is used when no rules are matched.
   */
  defaultStrategy?: UpdateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategy;
  /**
   * @remarks
   * The optional list of override rules. Currently, a maximum of one rule is supported. Each rule must specify both Match and Strategy.
   */
  rules?: UpdateKnowledgeBaseRequestShardingStrategyConfigRules[];
  static names(): { [key: string]: string } {
    return {
      defaultStrategy: 'DefaultStrategy',
      rules: 'Rules',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultStrategy: UpdateKnowledgeBaseRequestShardingStrategyConfigDefaultStrategy,
      rules: { 'type': 'array', 'itemType': UpdateKnowledgeBaseRequestShardingStrategyConfigRules },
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

export class UpdateKnowledgeBaseRequest extends $dara.Model {
  /**
   * @remarks
   * The JSON string array of PAS administrator account external IDs. The entire list is replaced when this parameter is provided, and the original list is retained when this parameter is omitted. An empty array [] clears explicit administrators without changing the owner of the personal knowledge base. Requires PolarRAG 1.0.13 or later.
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
   * test desc
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether to inherit the space chunking strategy. Set this parameter to true to resume inheriting the space chunking strategy. In this case, you cannot specify ShardingStrategyConfig at the same time. If you explicitly set this parameter to false, you must specify ShardingStrategyConfig at the same time. Requires PolarRAG 1.0.16 or later.
   * 
   * @example
   * true
   */
  inheritSpaceStrategy?: boolean;
  /**
   * @remarks
   * The ID of the knowledge base to update. You can obtain the ID from the response of the CreateKnowledgeBase operation.
   * 
   * This parameter is required.
   * 
   * @example
   * pkb-xxxxx
   */
  knowledgeBaseId?: string;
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
   * The search mode. Valid values:
   * * balanced: Balanced mode. This is the default value.
   * * precise: Precise mode.
   * * semantic: Semantic mode.
   * * knn: KNN mode.
   * * rrf: RRF fusion.
   * 
   * @example
   * balanced
   */
  searchMode?: string;
  /**
   * @remarks
   * The default chunking strategy configuration for the knowledge base. If this parameter and InheritSpaceStrategy are omitted, the existing chunking strategy is retained. Simple strategies and composite strategies that match by content type are supported. Requires PolarRAG 1.0.16 or later.
   * 
   * @example
   * {"DefaultStrategy":{"Type":"hybrid"}}
   */
  shardingStrategyConfig?: UpdateKnowledgeBaseRequestShardingStrategyConfig;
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
      inheritSpaceStrategy: 'InheritSpaceStrategy',
      knowledgeBaseId: 'KnowledgeBaseId',
      name: 'Name',
      regionId: 'RegionId',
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
      inheritSpaceStrategy: 'boolean',
      knowledgeBaseId: 'string',
      name: 'string',
      regionId: 'string',
      searchMode: 'string',
      shardingStrategyConfig: UpdateKnowledgeBaseRequestShardingStrategyConfig,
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

