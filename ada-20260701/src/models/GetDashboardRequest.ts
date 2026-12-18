// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDashboardRequest extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the dashboard to be queried.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef
   */
  dashboardId?: string;
  /**
   * @remarks
   * The version number of the dashboard.
   * 
   * @example
   * 2
   */
  dashboardVersion?: string;
  /**
   * @remarks
   * Specifies whether to return the version content.
   * 
   * @example
   * false
   */
  includeContent?: boolean;
  /**
   * @remarks
   * The URL name of the dashboard.
   * 
   * @example
   * revenue-dashboard
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      dashboardId: 'DashboardId',
      dashboardVersion: 'DashboardVersion',
      includeContent: 'IncludeContent',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dashboardId: 'string',
      dashboardVersion: 'string',
      includeContent: 'boolean',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

