// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIndicesResponseBodyDataIndicesStructuredIndexConfig extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the field participates in model responses. A value of **true** indicates that the retrieval results of this column are used as input information when the large language model generates responses.
   * 
   * @example
   * true
   */
  isRecall?: boolean;
  /**
   * @remarks
   * Specifies whether the field participates in knowledge base retrieval. A value of **true** indicates that the knowledge base is allowed to search in the data of this column.
   * 
   * @example
   * true
   */
  isSearch?: boolean;
  /**
   * @remarks
   * The name of the index field.
   * 
   * @example
   * name
   */
  name?: string;
  /**
   * @remarks
   * The type of the index field.
   * 
   * @example
   * string
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      isRecall: 'IsRecall',
      isSearch: 'IsSearch',
      name: 'Name',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      isRecall: 'boolean',
      isSearch: 'boolean',
      name: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIndicesResponseBodyDataIndices extends $dara.Model {
  /**
   * @remarks
   * The estimated chunk length. Valid values: 1 to 2048.
   * 
   * @example
   * 5
   */
  chunkSize?: number;
  /**
   * @remarks
   * The configuration mode used by the knowledge base. Valid values:
   * - recommend: recommended configuration
   * - user-defined: custom configuration
   * 
   * @example
   * recommend
   */
  confgModel?: string;
  /**
   * @remarks
   * The description of the knowledge base.
   * 
   * @example
   * The products in the list are mainly targeted at overseas customers
   */
  description?: string;
  /**
   * @remarks
   * The list of document IDs.
   */
  documentIds?: string[];
  /**
   * @remarks
   * The name of the embedding model. Valid values:
   * 
   * <props="china">
   * 
   * - text-embedding-v4: text-embedding-v4 model
   * - text-embedding-v3: text-embedding-v3 model
   * - text-embedding-v2: text-embedding-v2 model
   * 
   * 
   * 
   * <props="intl">
   * 
   * - text-embedding-v2: text-embedding-v2 model
   * 
   * @example
   * text-embedding-v2
   */
  embeddingModelName?: string;
  /**
   * @remarks
   * Specifies whether <props="china">[multi-turn conversation rewriting](https://help.aliyun.com/model-studio/use-cases/rag-optimization#b7031e2ad6cji)<props="intl">[multi-turn conversation rewriting](https://www.alibabacloud.com/help/model-studio/use-cases/rag-optimization#b7031e2ad6cji) is enabled for the knowledge base. Valid values:
   * - true: enabled
   * - false: disabled
   * 
   * @example
   * false
   */
  enableRewrite?: boolean;
  /**
   * @remarks
   * The ID of the knowledge base, which is the `Data.Id` value returned by the **CreateIndex** operation.
   * 
   * @example
   * lecxr5xxxx
   */
  id?: string;
  /**
   * @remarks
   * The name of the knowledge base.
   * 
   * @example
   * XXXX product list
   */
  name?: string;
  /**
   * @remarks
   * The chunk overlap length. Valid values: 0 to 1024.
   * 
   * @example
   * 10
   */
  overlapSize?: number;
  /**
   * @remarks
   * The commercial knowledge base CU specification, which is valid only for the Enterprise Edition.
   * 
   * @example
   * 1
   */
  pipelineCommercialCu?: number;
  /**
   * @remarks
   * The commercial knowledge base type specification.
   * 
   * @example
   * standard
   */
  pipelineCommercialType?: string;
  /**
   * @remarks
   * The storage usage of the knowledge base, in GB.
   * 
   * @example
   * 0.03
   */
  pipelineStorageUsage?: number;
  /**
   * @remarks
   * The similarity threshold. Valid values: 0.01 to 1.00.
   * 
   * @example
   * 0.01
   */
  rerankMinScore?: string;
  /**
   * @remarks
   * The name of the rerank model. Valid values:
   * 
   * <props="china">
   * 
   * - qwen3-rerank-hybrid: qwen3-rerank (hybrid) ranking
   * - qwen3-rerank: qwen3-rerank ranking
   * - gte-rerank-hybrid: gte-rerank (hybrid) ranking
   * - gte-rerank: gte-rerank ranking
   * 
   * 
   * 
   * <props="intl">
   * 
   * - gte-rerank-hybrid: official ranking
   * - gte-rerank: gte-rerank ranking
   * 
   * @example
   * gte-rerank-hybrid
   */
  rerankModelName?: string;
  /**
   * @remarks
   * The sentence separators. If multiple separators are used, separate them with a vertical bar (|). Valid values:
   * - 
   * : line break
   * - ，: Chinese comma
   * - ,: English comma
   * - 。: Chinese period
   * - .: English period
   * - ！: Chinese exclamation mark
   * - !: English exclamation mark
   * - ；: Chinese semicolon
   * - ;: English semicolon
   * - ？: Chinese question mark
   * - ?: English question mark
   * 
   * @example
   * \n
   */
  separator?: string;
  /**
   * @remarks
   * The instance ID of the vector storage for the knowledge base.
   * 
   * @example
   * gp-bp1gq62t1788yxxxx
   */
  sinkInstanceId?: string;
  /**
   * @remarks
   * The region of the vector storage instance for the knowledge base.
   * 
   * @example
   * cn-hangzhou
   */
  sinkRegion?: string;
  /**
   * @remarks
   * The vector storage type of the knowledge base. Valid values:
   * - ES: built-in vector database
   * - BUILT_IN: built-in vector database
   * - ADB: AnalyticDB for PostgreSQL database
   * 
   * @example
   * BUILT_IN
   */
  sinkType?: string;
  /**
   * @remarks
   * The data type of <props="china">[application data](https://bailian.console.aliyun.com/?tab=app#/data-center)<props="intl">[application data](https://modelstudio.console.alibabacloud.com/?tab=app#/data-center) in Alibaba Cloud Model Studio.
   * 
   * 
   * For document search<props="china">/audio and video search knowledge bases, valid values:
   * - DATA_CENTER_CATEGORY: category
   * - DATA_CENTER_FILE: file
   * 
   * For data query/image Q&A knowledge bases, valid values:
   * - DATA_CENTER_STRUCTURED_TABLE: data table
   * 
   * @example
   * DATA_CENTER_FILE
   */
  sourceType?: string;
  /**
   * @remarks
   * The type of the knowledge base. Valid values:
   * 
   * - UNSTRUCTURED: document search.
   * 
   * @example
   * UNSTRUCTURED
   */
  structureType?: string;
  /**
   * @remarks
   * The index configuration information in a data query or image Q&A knowledge base.
   */
  structuredIndexConfig?: ListIndicesResponseBodyDataIndicesStructuredIndexConfig[];
  static names(): { [key: string]: string } {
    return {
      chunkSize: 'ChunkSize',
      confgModel: 'ConfgModel',
      description: 'Description',
      documentIds: 'DocumentIds',
      embeddingModelName: 'EmbeddingModelName',
      enableRewrite: 'EnableRewrite',
      id: 'Id',
      name: 'Name',
      overlapSize: 'OverlapSize',
      pipelineCommercialCu: 'PipelineCommercialCu',
      pipelineCommercialType: 'PipelineCommercialType',
      pipelineStorageUsage: 'PipelineStorageUsage',
      rerankMinScore: 'RerankMinScore',
      rerankModelName: 'RerankModelName',
      separator: 'Separator',
      sinkInstanceId: 'SinkInstanceId',
      sinkRegion: 'SinkRegion',
      sinkType: 'SinkType',
      sourceType: 'SourceType',
      structureType: 'StructureType',
      structuredIndexConfig: 'StructuredIndexConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chunkSize: 'number',
      confgModel: 'string',
      description: 'string',
      documentIds: { 'type': 'array', 'itemType': 'string' },
      embeddingModelName: 'string',
      enableRewrite: 'boolean',
      id: 'string',
      name: 'string',
      overlapSize: 'number',
      pipelineCommercialCu: 'number',
      pipelineCommercialType: 'string',
      pipelineStorageUsage: 'number',
      rerankMinScore: 'string',
      rerankModelName: 'string',
      separator: 'string',
      sinkInstanceId: 'string',
      sinkRegion: 'string',
      sinkType: 'string',
      sourceType: 'string',
      structureType: 'string',
      structuredIndexConfig: { 'type': 'array', 'itemType': ListIndicesResponseBodyDataIndicesStructuredIndexConfig },
    };
  }

  validate() {
    if(Array.isArray(this.documentIds)) {
      $dara.Model.validateArray(this.documentIds);
    }
    if(Array.isArray(this.structuredIndexConfig)) {
      $dara.Model.validateArray(this.structuredIndexConfig);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIndicesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of knowledge bases.
   */
  indices?: ListIndicesResponseBodyDataIndices[];
  /**
   * @remarks
   * The returned page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The returned number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of returned entries.
   * 
   * @example
   * 48
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      indices: 'Indices',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      indices: { 'type': 'array', 'itemType': ListIndicesResponseBodyDataIndices },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.indices)) {
      $dara.Model.validateArray(this.indices);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIndicesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * Index.InvalidParameter
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   */
  data?: ListIndicesResponseBodyData;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Required parameter(%s) missing or invalid, please check the request parameters.
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 17204B98-xxxx-4F9A-8464-2446A84821CA
   */
  requestId?: string;
  /**
   * @remarks
   * The status code returned by the operation.
   * 
   * @example
   * 200
   */
  status?: string;
  /**
   * @remarks
   * Specifies whether the operation is successful. Valid values:
   * - true: successful
   * - false: failed
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      status: 'Status',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ListIndicesResponseBodyData,
      message: 'string',
      requestId: 'string',
      status: 'string',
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

