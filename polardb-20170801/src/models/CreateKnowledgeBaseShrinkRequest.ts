// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateKnowledgeBaseShrinkRequest extends $dara.Model {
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
      embeddingDimension: 'EmbeddingDimension',
      embeddingModel: 'EmbeddingModel',
      indexMode: 'IndexMode',
      knowledgeBaseType: 'KnowledgeBaseType',
      knowledgeSpaceId: 'KnowledgeSpaceId',
      name: 'Name',
      regionId: 'RegionId',
      rerankModel: 'RerankModel',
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
      embeddingDimension: 'number',
      embeddingModel: 'string',
      indexMode: 'string',
      knowledgeBaseType: 'string',
      knowledgeSpaceId: 'string',
      name: 'string',
      regionId: 'string',
      rerankModel: 'string',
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

