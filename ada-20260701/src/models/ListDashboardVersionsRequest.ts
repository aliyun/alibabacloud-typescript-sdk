// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDashboardVersionsRequest extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the target dashboard.
   * 
   * This parameter is required.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef
   */
  dashboardId?: string;
  /**
   * @remarks
   * The maximum number of versions to return per page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token returned from the previous page. This opaque token is used to retrieve earlier versions. Do not specify this parameter when querying the first page.
   * 
   * @example
   * eyJrIjoidmVyc2lvbnMifQ.0123456789abcdef012345
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      dashboardId: 'DashboardId',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dashboardId: 'string',
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

