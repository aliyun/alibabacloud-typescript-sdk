// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDashboardsRequest extends $dara.Model {
  /**
   * @remarks
   * Filters dashboards by substring match on the display title. If no title is set, the URL name is used. The keyword can be up to 128 characters in length.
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
   * Filters dashboards by exact URL name. The name can be up to 128 characters in length.
   * 
   * @example
   * revenue-dashboard
   */
  name?: string;
  /**
   * @remarks
   * The NextToken returned from the previous page. This opaque pagination token is used to retrieve the next page of data. Do not specify this parameter for the first query.
   * 
   * @example
   * eyJrIjoiZGFzaGJvYXJkcyJ9.0123456789abcdef012345
   */
  nextToken?: string;
  /**
   * @remarks
   * The field by which to sort the results. Valid values:
   * - UPDATED_AT: Sort by last modified time. This is the default value.
   * - CREATED_AT: Sort by creation time.
   * 
   * @example
   * UPDATED_AT
   */
  sortBy?: string;
  /**
   * @remarks
   * The sort order. Valid values:
   * - DESC: Descending order. This is the default value.
   * - ASC: Ascending order.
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

