// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class CreateDashboardResponseBodyDashboard extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the dashboard.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef
   */
  dashboardId?: string;
  /**
   * @remarks
   * The description of the dashboard, which can be up to 2,000 characters in length. If not set, it is an empty string.
   * 
   * @example
   * Displays the daily revenue and order trends of core channels
   */
  description?: string;
  /**
   * @remarks
   * The time when the dashboard was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1795140000000
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The time when the dashboard was last modified. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1795140300000
   */
  gmtModified?: number;
  /**
   * @remarks
   * The latest saved version number of the dashboard, which monotonically increases starting from 1.
   * 
   * @example
   * 2
   */
  latestVersion?: string;
  /**
   * @remarks
   * The URL name of the dashboard, which is unique within the same tenant. It contains only lowercase letters, digits, underscores, and hyphens, and is 1 to 128 characters in length.
   * 
   * @example
   * revenue-dashboard
   */
  name?: string;
  /**
   * @remarks
   * The permission level of the current caller for the dashboard. Valid values: `OWNER` (owner, including the override permission of the Alibaba Cloud account administrator), `EDIT` (editable), and `READ` (read-only).
   * 
   * @example
   * OWNER
   */
  permission?: string;
  /**
   * @remarks
   * The currently published version number. This field is not returned if the dashboard has not been published.
   * 
   * @example
   * 1
   */
  publishedVersion?: string;
  /**
   * @remarks
   * The concurrency control version number of the dashboard, which is an opaque string. You must pass it as is for `ExpectedRevision` when performing subsequent write operations.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef.2
   */
  revision?: string;
  /**
   * @remarks
   * The display title of the dashboard, which is 1 to 128 characters in length.
   * 
   * @example
   * Revenue overview dashboard
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      dashboardId: 'DashboardId',
      description: 'Description',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      latestVersion: 'LatestVersion',
      name: 'Name',
      permission: 'Permission',
      publishedVersion: 'PublishedVersion',
      revision: 'Revision',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dashboardId: 'string',
      description: 'string',
      gmtCreate: 'number',
      gmtModified: 'number',
      latestVersion: 'string',
      name: 'string',
      permission: 'string',
      publishedVersion: 'string',
      revision: 'string',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateDashboardResponseBody extends $dara.Model {
  /**
   * @remarks
   * The metadata object of the created dashboard.
   * 
   * @example
   * {"DashboardId":"dash_0123456789abcdef0123456789abcdef","Name":"revenue-dashboard","Title":"Revenue overview dashboard","Description":"Displays the daily revenue and order trends of core channels.","LatestVersion":"1","Permission":"OWNER","Revision":"dash_0123456789abcdef0123456789abcdef.1","GmtCreate":1795140000000,"GmtModified":1795140000000}
   */
  dashboard?: CreateDashboardResponseBodyDashboard;
  /**
   * @remarks
   * The unique identity of the request, which is used for Tracing Analysis and troubleshooting.
   * 
   * @example
   * 0A1B2C3D-4E5F-6789-ABCD-EF0123456789
   */
  requestId?: string;
  /**
   * @remarks
   * The initial version number generated for the newly created dashboard, which is usually `1`.
   * 
   * @example
   * 1
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      dashboard: 'Dashboard',
      requestId: 'RequestId',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dashboard: CreateDashboardResponseBodyDashboard,
      requestId: 'string',
      version: 'string',
    };
  }

  validate() {
    if(this.dashboard && typeof (this.dashboard as any).validate === 'function') {
      (this.dashboard as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

