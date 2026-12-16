// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RetrieveKnowledgePointsResponseBodyDataAmbiguitiesCandidates extends $dara.Model {
  /**
   * @remarks
   * The ID used to locate the knowledge point. Copy it exactly as shown in the search results and use it with the associated `KnowledgeBaseId` and `Type`. Do not parse or convert it.
   * 
   * @example
   * node-sales
   */
  id?: string;
  /**
   * @remarks
   * The ID of the knowledge base that contains the knowledge point. Use it with `Type` and `Id` to locate the knowledge point.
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
   * The category used to read the knowledge point. Use `GRAPH` for current focus objects and graph nodes.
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
   * Candidate graph nodes for an ambiguous match. For each candidate, use its `KnowledgeBaseId`, `Type`, and `Id` to read its details. The presence of a candidate does not indicate that the user selected it.
   */
  candidates?: RetrieveKnowledgePointsResponseBodyDataAmbiguitiesCandidates[];
  /**
   * @remarks
   * The name or description in the query whose referenced object has yet to be identified.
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
   * The `Id` of the start node in `Nodes` for this path.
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
   * The `Id` of the end node in `Nodes` for this path.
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
   * The ID used to locate the knowledge point. Copy it exactly as shown in the search results and use it with the associated `KnowledgeBaseId` and `Type`. Do not parse or convert it.
   * 
   * @example
   * node-sales
   */
  id?: string;
  /**
   * @remarks
   * The ID of the knowledge base that contains the knowledge point. Use it with `Type` and `Id` to locate the knowledge point.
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
   * The category used to read the knowledge point. Use `GRAPH` for current focus objects and graph nodes.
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
   * The full file name of the original document used to build the knowledge base. This field does not give the name of the current knowledge point snippet.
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
   * Distinct count by refund order number.
   */
  definition?: string;
  /**
   * @remarks
   * The published and verifiable complete calculation expression of the metric. This parameter is omitted if no reliable formula is available.
   * 
   * @example
   * COUNT(DISTINCT refund_id)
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
   * The ID used to locate the knowledge point. Copy it exactly as shown in the search results and use it with the associated `KnowledgeBaseId` and `Type`. Do not parse or convert it.
   * 
   * @example
   * node-sales
   */
  id?: string;
  /**
   * @remarks
   * The ID of the knowledge base that contains the knowledge point. Use it with `Type` and `Id` to locate the knowledge point.
   * 
   * @example
   * 12345678-1234-4234-8234-123456789abc
   */
  knowledgeBaseId?: string;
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
   * The read category of the knowledge point. GRAPH indicates a local graph, WIKI indicates a topic page, and KNOWLEDGE_CONTENT indicates knowledge content.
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
      sources: { 'type': 'array', 'itemType': RetrieveKnowledgePointsResponseBodyDataResultsSources },
      summary: 'string',
      title: 'string',
      type: 'string',
    };
  }

  validate() {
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
   * A sanitized, human-readable explanation of the warning. Use `Code` for programmatic checks.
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
   * The relationship paths between objects matched by this search. Path indexes do not correspond to indexes in `Results`. The search may return only some of the relationships.
   */
  paths?: RetrieveKnowledgePointsResponseBodyDataPaths[];
  /**
   * @remarks
   * Knowledge point summaries ranked by relevance across all knowledge bases. The total number of results does not exceed `MaxResults`. Results can include `GRAPH`, `WIKI`, and `KNOWLEDGE_CONTENT`.
   */
  results?: RetrieveKnowledgePointsResponseBodyDataResults[];
  /**
   * @remarks
   * Warnings about truncation, scope restrictions, or degraded operation for this request. Use `Code` for programmatic checks. `Message` provides a human-readable explanation.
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
   * The business error code. This field may be omitted on success. Failures follow the standard error response format.
   * 
   * @example
   * InvalidParameter
   */
  code?: string;
  /**
   * @remarks
   * The knowledge point summaries, relationship paths, candidates for ambiguous matches, and warnings for this search.
   */
  data?: RetrieveKnowledgePointsResponseBodyData;
  /**
   * @remarks
   * The human-readable description of the business error. This field may be omitted on success. Include `RequestId` when troubleshooting a failure.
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

