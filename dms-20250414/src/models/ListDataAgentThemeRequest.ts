// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDataAgentThemeRequest extends $dara.Model {
  /**
   * @remarks
   * The common scenarios, such as report or infographic.
   * 
   * @example
   * report
   */
  category?: string;
  /**
   * @remarks
   * **[Not supported]** The page size. Maximum value: 100.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * **[Not supported]** The pagination token for the next query. Valid values:
   * 
   * - If **NextToken** is empty, no subsequent query is available.
   * - If **NextToken** returns a value, the value is the token used to start the next query.
   * 
   * @example
   * f056501ada12****
   */
  nextToken?: string;
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The source. Valid values: system, custom, and derived.
   * 
   * @example
   * custom
   */
  themeFrom?: string;
  /**
   * @remarks
   * The theme stage. Valid values: design (design.md only) and template (complete and renderable).
   * 
   * @example
   * template
   */
  themeType?: string;
  /**
   * @remarks
   * The workspace context. If this parameter is left empty or set to personal, the personal workspace is queried. To query a specific collaborative workspace, specify its ID.
   * 
   * @example
   * 99fad*******6c0l4nlacu
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      themeFrom: 'ThemeFrom',
      themeType: 'ThemeType',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      maxResults: 'number',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      themeFrom: 'string',
      themeType: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

