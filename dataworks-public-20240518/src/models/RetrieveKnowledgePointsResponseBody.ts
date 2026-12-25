// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RetrieveKnowledgePointsResponseBodyDataAmbiguitiesCandidates extends $dara.Model {
  /**
   * @remarks
   * The ID used to locate the knowledge point. Copy this value exactly as it appears in the search results and use it together with the corresponding KnowledgeBaseId and Type. Do not parse or convert this value.
   * 
   * @example
   * node-sales
   */
  id?: string;
  /**
   * @remarks
   * The ID of the knowledge base to which the knowledge point belongs. This parameter is used together with Type and Id to locate the knowledge point.
   * 
   * @example
   * 12345678-1234-4234-8234-123456789abc
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * The display title of the current knowledge point.
   * 
   * @example
   * Sales revenue
   */
  title?: string;
  /**
   * @remarks
   * The category used to retrieve the knowledge point. Use GRAPH for the current focus objects and graph nodes.
   * 
   * @example
   * GRAPH
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      knowledgeBaseId: 'KnowledgeBaseId',
      title: 'Title',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      knowledgeBaseId: 'string',
      title: 'string',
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

export class RetrieveKnowledgePointsResponseBodyDataAmbiguities extends $dara.Model {
  /**
   * @remarks
   * The candidate graph nodes when ambiguity exists. Each candidate carries a KnowledgeBaseId, Type, and Id for retrieving details, which does not indicate that the user has confirmed the selection.
   */
  candidates?: RetrieveKnowledgePointsResponseBodyDataAmbiguitiesCandidates[];
  /**
   * @remarks
   * The name or description of the unresolved referent in the query.
   * 
   * @example
   * Sales revenue
   */
  mention?: string;
  static names(): { [key: string]: string } {
    return {
      candidates: 'Candidates',
      mention: 'Mention',
    };
  }

  static types(): { [key: string]: any } {
    return {
      candidates: { 'type': 'array', 'itemType': RetrieveKnowledgePointsResponseBodyDataAmbiguitiesCandidates },
      mention: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.candidates)) {
      $dara.Model.validateArray(this.candidates);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RetrieveKnowledgePointsResponseBodyDataPathsEdges extends $dara.Model {
  /**
   * @remarks
   * The Id of the source node in the Nodes array of the same path.
   * 
   * @example
   * node-sales
   */
  fromId?: string;
  /**
   * @remarks
   * The public relationship type directed from the source node to the destination node. For example, CALCULATED_FROM indicates that the source node is calculated based on the destination node. You cannot infer the complete formula solely based on the relationship type.
   * 
   * @example
   * CALCULATED_FROM
   */
  relationType?: string;
  /**
   * @remarks
   * The Id of the destination node in the Nodes array of the same path.
   * 
   * @example
   * node-orders
   */
  toId?: string;
  static names(): { [key: string]: string } {
    return {
      fromId: 'FromId',
      relationType: 'RelationType',
      toId: 'ToId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fromId: 'string',
      relationType: 'string',
      toId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RetrieveKnowledgePointsResponseBodyDataPathsNodes extends $dara.Model {
  /**
   * @remarks
   * The ID used to locate the knowledge point. Copy this value exactly as it appears in the search results and use it together with the corresponding KnowledgeBaseId and Type. Do not parse or convert this value.
   * 
   * @example
   * node-sales
   */
  id?: string;
  /**
   * @remarks
   * The ID of the knowledge base to which the knowledge point belongs. This parameter is used together with Type and Id to locate the knowledge point.
   * 
   * @example
   * 12345678-1234-4234-8234-123456789abc
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * The display title of the current knowledge point.
   * 
   * @example
   * Sales revenue
   */
  title?: string;
  /**
   * @remarks
   * The category used to retrieve the knowledge point. Use GRAPH for the current focus objects and graph nodes.
   * 
   * @example
   * GRAPH
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      knowledgeBaseId: 'KnowledgeBaseId',
      title: 'Title',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      knowledgeBaseId: 'string',
      title: 'string',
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

export class RetrieveKnowledgePointsResponseBodyDataPaths extends $dara.Model {
  /**
   * @remarks
   * The directed relationships that connect the nodes in the Nodes array of the current path.
   */
  edges?: RetrieveKnowledgePointsResponseBodyDataPathsEdges[];
  /**
   * @remarks
   * The graph nodes in the current relationship path. You can retrieve the details of each node by using its KnowledgeBaseId, Type, and Id.
   */
  nodes?: RetrieveKnowledgePointsResponseBodyDataPathsNodes[];
  static names(): { [key: string]: string } {
    return {
      edges: 'Edges',
      nodes: 'Nodes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      edges: { 'type': 'array', 'itemType': RetrieveKnowledgePointsResponseBodyDataPathsEdges },
      nodes: { 'type': 'array', 'itemType': RetrieveKnowledgePointsResponseBodyDataPathsNodes },
    };
  }

  validate() {
    if(Array.isArray(this.edges)) {
      $dara.Model.validateArray(this.edges);
    }
    if(Array.isArray(this.nodes)) {
      $dara.Model.validateArray(this.nodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RetrieveKnowledgePointsResponseBodyDataResultsSources extends $dara.Model {
  /**
   * @remarks
   * The temporary HTTPS download URL of the original file, valid for 2 hours. This URL is returned only when the source can be reliably located and the caller has read permissions for the original file. Do not forward this URL publicly or store it for long-term use.
   * 
   * @example
   * https://example.com/sales-policy.pdf
   */
  downloadUrl?: string;
  /**
   * @remarks
   * The expiration time of the download URL, as a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1794376800000
   */
  expirationTime?: number;
  /**
   * @remarks
   * The full file name of the original document used for building, not the name of the current knowledge point snippet.
   * 
   * @example
   * Sales_policy.pdf
   */
  fileName?: string;
  static names(): { [key: string]: string } {
    return {
      downloadUrl: 'DownloadUrl',
      expirationTime: 'ExpirationTime',
      fileName: 'FileName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      downloadUrl: 'string',
      expirationTime: 'number',
      fileName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RetrieveKnowledgePointsResponseBodyDataResults extends $dara.Model {
  /**
   * @remarks
   * The published business definition of the metric. This parameter is omitted if no reliable definition is available.
   * 
   * @example
   * The sum of the actual payment amounts of paid orders
   */
  definition?: string;
  /**
   * @remarks
   * The published and verifiable complete calculation expression of the metric. This parameter is omitted if no reliable formula is available.
   * 
   * @example
   * SUM(paid_amount)
   */
  expression?: string;
  /**
   * @remarks
   * The explicitly annotated expression dialect of the published definition. This parameter is omitted if no dialect is annotated.
   * 
   * @example
   * sql
   */
  expressionDialect?: string;
  /**
   * @remarks
   * The ID used to locate the knowledge point. Copy this value exactly as it appears in the search results and use it together with the corresponding KnowledgeBaseId and Type. Do not parse or convert this value.
   * 
   * @example
   * node-sales
   */
  id?: string;
  /**
   * @remarks
   * The ID of the knowledge base to which the knowledge point belongs. This parameter is used together with Type and Id to locate the knowledge point.
   * 
   * @example
   * 12345678-1234-4234-8234-123456789abc
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * The semantic context returned when a metric in the knowledge graph matches the query. The object can contain the following string fields: Definition (business definition), Expression (calculation expression), ExpressionDialect (expression dialect), and CalculationInstructions (calculation rules, such as deduplication rules and filter conditions). Only fields with values are returned. This object is omitted if no semantic information is available. The search summary may be incomplete. To view details, call GetKnowledgePoint by using the KnowledgeBaseId, Type, and Id from the result.
   * 
   * @example
   * {"Definition": "The sum of the actual payment amounts of paid orders.", "Expression": "SUM(paid_amount)", "ExpressionDialect": "sql", "CalculationInstructions": "Only successfully paid orders are counted, and each order is counted once."}
   */
  semanticContext?: { [key: string]: any };
  /**
   * @remarks
   * The download information of the uploaded original documents explicitly associated with the current content. This parameter is omitted if no reliable source is available or if the caller lacks read permissions for the original files. The ability to retrieve a knowledge point does not imply the permission to download the complete original file.
   */
  sources?: RetrieveKnowledgePointsResponseBodyDataResultsSources[];
  /**
   * @remarks
   * The readable summary of the knowledge point. The summary is not guaranteed to contain the complete content. To obtain details, call GetKnowledgePoint.
   * 
   * @example
   * The sales revenue metric and its associated order table
   */
  summary?: string;
  /**
   * @remarks
   * The display title of the current knowledge point.
   * 
   * @example
   * Sales revenue
   */
  title?: string;
  /**
   * @remarks
   * The category used to retrieve the knowledge point. GRAPH indicates a local graph, WIKI indicates a topic page, and KNOWLEDGE_CONTENT indicates knowledge content.
   * 
   * @example
   * GRAPH
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      definition: 'Definition',
      expression: 'Expression',
      expressionDialect: 'ExpressionDialect',
      id: 'Id',
      knowledgeBaseId: 'KnowledgeBaseId',
      semanticContext: 'SemanticContext',
      sources: 'Sources',
      summary: 'Summary',
      title: 'Title',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      definition: 'string',
      expression: 'string',
      expressionDialect: 'string',
      id: 'string',
      knowledgeBaseId: 'string',
      semanticContext: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      sources: { 'type': 'array', 'itemType': RetrieveKnowledgePointsResponseBodyDataResultsSources },
      summary: 'string',
      title: 'string',
      type: 'string',
    };
  }

  validate() {
    if(this.semanticContext) {
      $dara.Model.validateMap(this.semanticContext);
    }
    if(Array.isArray(this.sources)) {
      $dara.Model.validateArray(this.sources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RetrieveKnowledgePointsResponseBodyDataWarnings extends $dara.Model {
  /**
   * @remarks
   * The truncation or degradation warning code. For example, CONTENT_TRUNCATED indicates that the content is truncated, and SOURCE_UNAVAILABLE indicates that the original file download is temporarily unavailable.
   * 
   * @example
   * CONTENT_TRUNCATED
   */
  code?: string;
  /**
   * @remarks
   * The sanitized human-readable explanation of the current warning. Use Code for programmatic judgment instead of relying on the text.
   * 
   * @example
   * Some content exceeded the length limit and was truncated
   */
  message?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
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

export class RetrieveKnowledgePointsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ambiguity descriptions and candidate objects returned when the target is not yet confirmed.
   */
  ambiguities?: RetrieveKnowledgePointsResponseBodyDataAmbiguities[];
  /**
   * @remarks
   * The object relationship paths matched in the current search. These paths do not correspond to the Results array by index, and the system does not guarantee that all relationships are exhaustively listed.
   */
  paths?: RetrieveKnowledgePointsResponseBodyDataPaths[];
  /**
   * @remarks
   * Knowledge point summaries ranked using a common relevance measure. The total number of results across knowledge bases does not exceed MaxResults. The results can include GRAPH, WIKI, and KNOWLEDGE_CONTENT.
   */
  results?: RetrieveKnowledgePointsResponseBodyDataResults[];
  /**
   * @remarks
   * The truncation, scope limitation, or degradation warnings for the current call. Use Code for programmatic judgment, and use Message only for human-readable explanations.
   */
  warnings?: RetrieveKnowledgePointsResponseBodyDataWarnings[];
  static names(): { [key: string]: string } {
    return {
      ambiguities: 'Ambiguities',
      paths: 'Paths',
      results: 'Results',
      warnings: 'Warnings',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ambiguities: { 'type': 'array', 'itemType': RetrieveKnowledgePointsResponseBodyDataAmbiguities },
      paths: { 'type': 'array', 'itemType': RetrieveKnowledgePointsResponseBodyDataPaths },
      results: { 'type': 'array', 'itemType': RetrieveKnowledgePointsResponseBodyDataResults },
      warnings: { 'type': 'array', 'itemType': RetrieveKnowledgePointsResponseBodyDataWarnings },
    };
  }

  validate() {
    if(Array.isArray(this.ambiguities)) {
      $dara.Model.validateArray(this.ambiguities);
    }
    if(Array.isArray(this.paths)) {
      $dara.Model.validateArray(this.paths);
    }
    if(Array.isArray(this.results)) {
      $dara.Model.validateArray(this.results);
    }
    if(Array.isArray(this.warnings)) {
      $dara.Model.validateArray(this.warnings);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RetrieveKnowledgePointsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business error code. This field may be omitted if the request is successful. If the request fails, the common error response protocol is followed.
   * 
   * @example
   * InvalidParameter
   */
  code?: string;
  /**
   * @remarks
   * The knowledge point summaries, relationship paths, candidates for ambiguous matches, and warnings for the current search.
   */
  data?: RetrieveKnowledgePointsResponseBodyData;
  /**
   * @remarks
   * The human-readable explanation of the business error. This field may be omitted if the request is successful. When troubleshooting a failure, provide RequestId as well.
   * 
   * @example
   * The request parameters are invalid.
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request, which can be used to troubleshoot issues.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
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
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: RetrieveKnowledgePointsResponseBodyData,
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

