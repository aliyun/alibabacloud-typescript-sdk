// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RetrieveKnowledgePointsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The graph objects to focus the search on. You can specify up to 2 unique objects. The objects must be within the current authorized search scope and do not expand permissions.
   */
  focusObjectsShrink?: string;
  /**
   * @remarks
   * The list of knowledge base IDs to search. Specify 1 to 50 unique IDs. If omitted, the service discovers knowledge bases that the caller is authorized to access. If specified, the service checks access to each knowledge base. The entire request fails if the caller lacks access to any of them.
   */
  knowledgeBaseIdsShrink?: string;
  /**
   * @remarks
   * The types of knowledge points to include in the search. Specify 1 to 3 distinct types: `GRAPH` (knowledge graph), `WIKI` (wiki page), or `KNOWLEDGE_CONTENT` (knowledge content). If omitted, no type filter is applied. If you specify `FocusObjects`, the list must include `GRAPH`. The service returns results for a selected type only if it finds relevant matches of that type.
   */
  knowledgePointTypesShrink?: string;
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
   * The natural language question. After trimming leading and trailing whitespace, the question must be non-empty and contain no more than 256 Unicode code points.
   * 
   * This parameter is required.
   * 
   * @example
   * How is sales revenue calculated, and which tables does it come from?
   */
  query?: string;
  static names(): { [key: string]: string } {
    return {
      focusObjectsShrink: 'FocusObjects',
      knowledgeBaseIdsShrink: 'KnowledgeBaseIds',
      knowledgePointTypesShrink: 'KnowledgePointTypes',
      maxResults: 'MaxResults',
      query: 'Query',
    };
  }

  static types(): { [key: string]: any } {
    return {
      focusObjectsShrink: 'string',
      knowledgeBaseIdsShrink: 'string',
      knowledgePointTypesShrink: 'string',
      maxResults: 'number',
      query: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

