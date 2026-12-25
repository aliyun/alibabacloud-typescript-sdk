// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RetrieveKnowledgePointsRequestFocusObjects extends $dara.Model {
  /**
   * @remarks
   * The ID used to locate the knowledge point. Copy this value exactly as it appears in the search results and use it together with the corresponding KnowledgeBaseId and Type. Do not parse or convert this value.
   * 
   * This parameter is required.
   * 
   * @example
   * node-sales
   */
  id?: string;
  /**
   * @remarks
   * The ID of the knowledge base to which the knowledge point belongs. This parameter is used together with Type and Id to locate the knowledge point.
   * 
   * This parameter is required.
   * 
   * @example
   * 12345678-1234-4234-8234-123456789abc
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * The category used to retrieve the knowledge point. Use GRAPH for the current focus objects and graph nodes.
   * 
   * This parameter is required.
   * 
   * @example
   * GRAPH
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      knowledgeBaseId: 'KnowledgeBaseId',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      knowledgeBaseId: 'string',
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

export class RetrieveKnowledgePointsRequest extends $dara.Model {
  /**
   * @remarks
   * The graph objects to focus the search on. You can specify up to 2 unique objects. The objects must be within the current authorized search scope and do not expand permissions.
   */
  focusObjects?: RetrieveKnowledgePointsRequestFocusObjects[];
  /**
   * @remarks
   * The list of knowledge base IDs to restrict the search. You can specify 1 to 50 unique IDs. If this parameter is omitted, knowledge bases are discovered within the authorization scope of the current caller. If knowledge bases are explicitly specified, access permissions are checked for each one. If the caller lacks permissions for any specified knowledge base, the entire request fails.
   */
  knowledgeBaseIds?: string[];
  /**
   * @remarks
   * The knowledge point types to restrict the search. You can specify 1 to 3 unique types: GRAPH (knowledge graph), WIKI (wiki page), and KNOWLEDGE_CONTENT (knowledge content). If this parameter is omitted, no type filtering is applied. If FocusObjects is specified, the type list must include GRAPH. If no relevant hits are found for a specified type, no results of that type are returned.
   */
  knowledgePointTypes?: string[];
  /**
   * @remarks
   * The maximum number of hits across all knowledge bases combined. Default value: 10. Valid values: 1 to 50. This is not a quota per knowledge base, nor is it a page size.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The natural language question. The value cannot be empty after leading and trailing whitespace is removed and can contain up to 256 Unicode code points.
   * 
   * This parameter is required.
   * 
   * @example
   * How is sales revenue calculated, and which tables does it come from?
   */
  query?: string;
  static names(): { [key: string]: string } {
    return {
      focusObjects: 'FocusObjects',
      knowledgeBaseIds: 'KnowledgeBaseIds',
      knowledgePointTypes: 'KnowledgePointTypes',
      maxResults: 'MaxResults',
      query: 'Query',
    };
  }

  static types(): { [key: string]: any } {
    return {
      focusObjects: { 'type': 'array', 'itemType': RetrieveKnowledgePointsRequestFocusObjects },
      knowledgeBaseIds: { 'type': 'array', 'itemType': 'string' },
      knowledgePointTypes: { 'type': 'array', 'itemType': 'string' },
      maxResults: 'number',
      query: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.focusObjects)) {
      $dara.Model.validateArray(this.focusObjects);
    }
    if(Array.isArray(this.knowledgeBaseIds)) {
      $dara.Model.validateArray(this.knowledgeBaseIds);
    }
    if(Array.isArray(this.knowledgePointTypes)) {
      $dara.Model.validateArray(this.knowledgePointTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

