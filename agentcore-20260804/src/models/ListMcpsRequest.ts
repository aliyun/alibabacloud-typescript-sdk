// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMcpsRequest extends $dara.Model {
  /**
   * @remarks
   * Filters the results by custom tag. The value must exactly match the tag.
   * 
   * @example
   * Knowledge base
   */
  customTag?: string;
  /**
   * @remarks
   * Specifies whether to return the full configuration of the virtual MCP. Default value: false. If this parameter is set to false, only the revision number, status, source, and number of tools are returned. To obtain the full configuration, call GetMcp or explicitly set this parameter to true.
   * 
   * @example
   * false
   */
  includeVirtualConfig?: boolean;
  /**
   * @remarks
   * The maximum number of entries to return per page.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The MCP service name or service ID. This parameter is used in conjunction with SearchType.
   * 
   * @example
   * my-mcp-server
   */
  name?: string;
  /**
   * @remarks
   * The pagination token for the next page.
   * 
   * @example
   * next-page-token
   */
  nextToken?: string;
  /**
   * @remarks
   * Filters the results by official usage tag.
   * 
   * @example
   * KNOWLEDGE_BASE
   */
  officialTag?: string;
  /**
   * @remarks
   * The name matching mode. This parameter takes effect only when Name is specified. Valid values: accurate (exact match) and blur (fuzzy match). Default value: blur.
   * 
   * @example
   * blur
   */
  searchType?: string;
  /**
   * @remarks
   * Filters the results by MCP type. If this parameter is not specified, all types are returned.
   * 
   * @example
   * VIRTUAL
   */
  type?: string;
  /**
   * @remarks
   * Specifies whether the service is still subject to the official template usage constraints.
   */
  usageActive?: boolean;
  static names(): { [key: string]: string } {
    return {
      customTag: 'customTag',
      includeVirtualConfig: 'includeVirtualConfig',
      maxResults: 'maxResults',
      name: 'name',
      nextToken: 'nextToken',
      officialTag: 'officialTag',
      searchType: 'searchType',
      type: 'type',
      usageActive: 'usageActive',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customTag: 'string',
      includeVirtualConfig: 'boolean',
      maxResults: 'number',
      name: 'string',
      nextToken: 'string',
      officialTag: 'string',
      searchType: 'string',
      type: 'string',
      usageActive: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

