// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateKnowledgeBaseShrinkRequest extends $dara.Model {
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
  shardingStrategyConfigShrink?: string;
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
      shardingStrategyConfigShrink: 'ShardingStrategyConfig',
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
      shardingStrategyConfigShrink: 'string',
      sourceDeleteSyncEnabled: 'boolean',
      stagingEnabled: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

