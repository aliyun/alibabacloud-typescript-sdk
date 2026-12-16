// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListKnowledgePointsRequest extends $dara.Model {
  /**
   * @remarks
   * The stable ID of the target knowledge base. You can obtain this ID by calling ListKnowledgeBases.
   * 
   * This parameter is required.
   * 
   * @example
   * 12345678-1234-4234-8234-123456789abc
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * The maximum number of knowledge points to return per page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor. Do not specify this parameter for the first page. For subsequent pages, pass the NextToken value from the previous response as is, and keep the knowledge base, type, and page size unchanged. An empty cursor indicates the end of the list. If the current page is empty but the cursor is not empty, continue querying.
   * 
   * @example
   * eyJvZmZzZXQiOjIwfQ
   */
  nextToken?: string;
  /**
   * @remarks
   * The type of the knowledge point. GRAPH indicates a local graph entry, WIKI indicates a Wiki page, and KNOWLEDGE_CONTENT indicates knowledge content. If this parameter is omitted, all types are listed.
   * 
   * @example
   * GRAPH
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      knowledgeBaseId: 'KnowledgeBaseId',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      knowledgeBaseId: 'string',
      maxResults: 'number',
      nextToken: 'string',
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

