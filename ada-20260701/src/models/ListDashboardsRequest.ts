// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDashboardsRequest extends $dara.Model {
  /**
   * @remarks
   * Filters dashboards by substring match on the display title (or the URL name if no title is set). The length cannot exceed 128 characters.
   * 
   * @example
   * Revenue
   */
  keyword?: string;
  /**
   * @remarks
   * The maximum number of dashboards to return per page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * Filters dashboards by exact match on the URL name. The length cannot exceed 128 characters.
   * 
   * @example
   * revenue-dashboard
   */
  name?: string;
  /**
   * @remarks
   * The NextToken (opaque pagination token) returned from the previous page, used to retrieve the next page of data. Do not pass this parameter when querying the first page.
   * 
   * @example
   * eyJrIjoiZGFzaGJvYXJkcyJ9.0123456789abcdef012345
   */
  nextToken?: string;
  /**
   * @remarks
   * The field to sort by. Valid values: UPDATED_AT (sort by last modified time, default) and CREATED_AT (sort by creation time).
   * 
   * @example
   * UPDATED_AT
   */
  sortBy?: string;
  /**
   * @remarks
   * The sort order. Valid values: DESC (descending order, default) and ASC (ascending order).
   * 
   * @example
   * DESC
   */
  sortOrder?: string;
  static names(): { [key: string]: string } {
    return {
      keyword: 'Keyword',
      maxResults: 'MaxResults',
      name: 'Name',
      nextToken: 'NextToken',
      sortBy: 'SortBy',
      sortOrder: 'SortOrder',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyword: 'string',
      maxResults: 'number',
      name: 'string',
      nextToken: 'string',
      sortBy: 'string',
      sortOrder: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

