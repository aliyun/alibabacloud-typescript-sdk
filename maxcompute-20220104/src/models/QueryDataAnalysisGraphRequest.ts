// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryDataAnalysisGraphRequest extends $dara.Model {
  /**
   * @remarks
   * The data source ID. The value must be 1 to 256 characters in length. This parameter is required for full graph queries. For incremental operations, only the global and datasources operations support this parameter.
   * 
   * @example
   * ds-01J5ZKQ8M7N2P4R6
   */
  datasourceId?: string;
  /**
   * @remarks
   * The data source name filter. The value can be up to 500 characters in length. This parameter is used for the datasources operation.
   * 
   * @example
   * Sales data source
   */
  datasourceName?: string;
  /**
   * @remarks
   * The data source type filter. The value can be up to 128 characters in length. This parameter is used for the datasources operation.
   * 
   * @example
   * maxcompute
   */
  datasourceType?: string;
  /**
   * @remarks
   * The expansion direction. Valid values: in (inbound edge), out (outbound edge, default value), up (upward), and down (downward). This parameter is used for the expandLayer operation.
   * 
   * @example
   * out
   */
  direction?: string;
  /**
   * @remarks
   * The business domain name. The value can be up to 500 characters in length. This parameter is required for the domain operation.
   * 
   * @example
   * Sales domain
   */
  domain?: string;
  /**
   * @remarks
   * Specifies whether to return only the root nodes of the business domain. Valid values: true and false. The default value for full graph queries is false.
   */
  domainRootsOnly?: boolean;
  /**
   * @remarks
   * The number of hops for subgraph expansion. Valid values: 1 to 3. Default value: 1. This parameter is used for the searchSubgraph operation.
   * 
   * @example
   * 1
   */
  hops?: number;
  /**
   * @remarks
   * The node key. The value can be up to 2,000 characters in length. This parameter is required for the node, crossGraph, expandNode, and expandLayer operations.
   * 
   * @example
   * metadata/odps_project/sales_orders
   */
  key?: string;
  /**
   * @remarks
   * The node label filter. The value must be 1 to 128 characters in length. This parameter is used for the expandNode operation.
   * 
   * @example
   * table
   */
  label?: string;
  /**
   * @remarks
   * The maximum number of entries to return. Valid values: 1 to 2000. The limit varies by operation: the maximum value for the search operation is 100 (default value: 100), the maximum value for the searchSubgraph operation is 200 (default value: 100), the maximum value for the crossGraph operation is 500 (default value: 500), and the default value for the expandNode and expandLayer operations is 500.
   * 
   * @example
   * 100
   */
  limit?: number;
  /**
   * @remarks
   * The match mode. Valid values: exact (exact match, default value) and fuzzy (fuzzy match). This parameter is used for the searchSubgraph operation.
   * 
   * @example
   * exact
   */
  matchMode?: string;
  /**
   * @remarks
   * The maximum number of edges to return. Valid values: 1 to 20000. The default value for full graph queries is 3000.
   * 
   * @example
   * 3000
   */
  maxEdges?: number;
  /**
   * @remarks
   * The maximum number of nodes to return. Valid values: 1 to 50000. The default value for full graph queries is 800. For the domain operation, the maximum value is 2000, and the default value is 1000.
   * 
   * @example
   * 800
   */
  maxNodes?: number;
  /**
   * @remarks
   * The maximum number of task root nodes. Valid values: 0 to 200. Default value: 40.
   * 
   * @example
   * 40
   */
  maxTaskRoots?: number;
  /**
   * @remarks
   * The type of the incremental graph operation. Valid values: global (global graph), domain (business domain graph), expandNode (expand node), expandLayer (expand by layer), search (search node), searchSubgraph (search subgraph), node (node details), crossGraph (cross-graph association), edge (edge details), schema (graph schema), domains (business domain list), and datasources (data source directory). If this parameter is not specified, the request is processed as a full graph query.
   * 
   * @example
   * search
   */
  operation?: string;
  /**
   * @remarks
   * The page number. Valid values: 1 to 10000. Default value: 1. This parameter is used for the datasources operation.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * The search keyword. The value can be up to 500 characters in length. This parameter is required for the search and searchSubgraph operations.
   * 
   * @example
   * Sales order
   */
  query?: string;
  /**
   * @remarks
   * The relationship type. The value can be up to 128 characters in length. It must start with a letter and can contain letters, digits, and underscores. This parameter is required for the edge operation.
   * 
   * @example
   * REFERENCES
   */
  relationType?: string;
  /**
   * @remarks
   * The search partition scope. Valid values: metadata (metadata), trace (trace), and knowledge (knowledge). You can specify up to three items. This parameter is used for the searchSubgraph operation. If this parameter is not specified, all partitions are used by default for the own view, and the metadata partition is used by default for the global view.
   */
  scope?: string[];
  /**
   * @remarks
   * The number of entries per page. Valid values: 1 to 1000. Default value: 100. This parameter is used for the datasources operation.
   * 
   * @example
   * 100
   */
  size?: number;
  /**
   * @remarks
   * Specifies whether to return only the skeleton graph. Valid values: true and false. The default value for full graph queries is false.
   */
  skeleton?: boolean;
  /**
   * @remarks
   * The source node key of the edge. The value can be up to 2,000 characters in length. This parameter is required for the edge operation.
   * 
   * @example
   * metadata/odps_project/sales_orders
   */
  sourceKey?: string;
  /**
   * @remarks
   * The target node key of the edge. The value can be up to 2,000 characters in length. This parameter is required for the edge operation.
   * 
   * @example
   * metadata/odps_project/customers
   */
  targetKey?: string;
  /**
   * @remarks
   * Specifies whether to return the task root nodes. Valid values: true and false. The default value for full graph queries is true.
   */
  taskRoots?: boolean;
  /**
   * @remarks
   * Specifies whether to enable usage filtering. Valid values: true and false. This parameter is used for the global operation.
   */
  usageFilter?: boolean;
  /**
   * @remarks
   * The visible scope of the graph. Valid values: global (global view, default value) and own (graph visible only to the current account).
   * 
   * @example
   * global
   */
  view?: string;
  /**
   * @remarks
   * The partition filter. Valid values: metadata (metadata), trace (trace), and knowledge (knowledge). This parameter is used for the expandNode operation.
   * 
   * @example
   * metadata
   */
  zone?: string;
  /**
   * @remarks
   * The partition mode. Valid values: all (all partitions, default value), metadata (metadata), trace (trace), and knowledge (knowledge). This parameter is used for full graph queries and the global operation.
   * 
   * @example
   * all
   */
  zoneMode?: string;
  static names(): { [key: string]: string } {
    return {
      datasourceId: 'datasourceId',
      datasourceName: 'datasourceName',
      datasourceType: 'datasourceType',
      direction: 'direction',
      domain: 'domain',
      domainRootsOnly: 'domainRootsOnly',
      hops: 'hops',
      key: 'key',
      label: 'label',
      limit: 'limit',
      matchMode: 'matchMode',
      maxEdges: 'maxEdges',
      maxNodes: 'maxNodes',
      maxTaskRoots: 'maxTaskRoots',
      operation: 'operation',
      page: 'page',
      query: 'query',
      relationType: 'relationType',
      scope: 'scope',
      size: 'size',
      skeleton: 'skeleton',
      sourceKey: 'sourceKey',
      targetKey: 'targetKey',
      taskRoots: 'taskRoots',
      usageFilter: 'usageFilter',
      view: 'view',
      zone: 'zone',
      zoneMode: 'zoneMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      datasourceId: 'string',
      datasourceName: 'string',
      datasourceType: 'string',
      direction: 'string',
      domain: 'string',
      domainRootsOnly: 'boolean',
      hops: 'number',
      key: 'string',
      label: 'string',
      limit: 'number',
      matchMode: 'string',
      maxEdges: 'number',
      maxNodes: 'number',
      maxTaskRoots: 'number',
      operation: 'string',
      page: 'number',
      query: 'string',
      relationType: 'string',
      scope: { 'type': 'array', 'itemType': 'string' },
      size: 'number',
      skeleton: 'boolean',
      sourceKey: 'string',
      targetKey: 'string',
      taskRoots: 'boolean',
      usageFilter: 'boolean',
      view: 'string',
      zone: 'string',
      zoneMode: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.scope)) {
      $dara.Model.validateArray(this.scope);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

