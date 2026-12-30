// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDashboardsResponseBodyDashboards extends $dara.Model {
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
   * The description of the dashboard. The length cannot exceed 2,000 characters. If not set, an empty string is returned.
   * 
   * @example
   * Displays daily revenue and order trends for core channels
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
   * The latest saved version number of the dashboard. It monotonically increases starting from 1.
   * 
   * @example
   * 2
   */
  latestVersion?: string;
  /**
   * @remarks
   * The URL name of the dashboard. It must be unique within the same tenant and can contain only lowercase letters, digits, underscores, and hyphens. The length must be 1 to 128 characters.
   * 
   * @example
   * revenue-dashboard
   */
  name?: string;
  /**
   * @remarks
   * The permission level of the current caller for the dashboard. Valid values: `OWNER` (owner, including override rights for the primary account administrator), `EDIT` (editable), and `READ` (read-only).
   * 
   * @example
   * OWNER
   */
  permission?: string;
  /**
   * @remarks
   * The currently published version number. This field is not returned if no version has been published.
   * 
   * @example
   * 1
   */
  publishedVersion?: string;
  /**
   * @remarks
   * The concurrency control version number of the dashboard (opaque string). You must pass this value exactly as `ExpectedRevision` when performing subsequent write operations.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef.2
   */
  revision?: string;
  /**
   * @remarks
   * The temporary signed access URL for the dashboard thumbnail (WebP image, recommended size 1200×630, no pixel size limit enforced by the server). This field is not returned if the thumbnail has not been generated. In the list, `READ` permission only retrieves the thumbnail of the published version, while `OWNER` or `EDIT` permission prioritizes the latest version and falls back to the published version if the thumbnail is missing.
   * 
   * @example
   * https://example-bucket.oss-cn-hangzhou.aliyuncs.com/snapshot-thumbnail/demo.webp
   */
  thumbnailUrl?: string;
  /**
   * @remarks
   * The display title of the dashboard. The length must be 1 to 128 characters.
   * 
   * @example
   * Revenue Overview Dashboard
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
      thumbnailUrl: 'ThumbnailUrl',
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
      thumbnailUrl: 'string',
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

export class ListDashboardsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of metadata for accessible dashboards on the current page.
   * 
   * @example
   * [{"DashboardId":"dash_0123456789abcdef0123456789abcdef","Name":"revenue-dashboard","Title":"Revenue Overview Dashboard","Description":"Displays daily revenue and order trends for core channels.","LatestVersion":"2","PublishedVersion":"1","Permission":"OWNER","Revision":"dash_0123456789abcdef0123456789abcdef.2","GmtCreate":1795140000000,"GmtModified":1795140300000}]
   */
  dashboards?: ListDashboardsResponseBodyDashboards[];
  /**
   * @remarks
   * The actual maximum number of results per page applied in this query.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The opaque pagination token required to query the next page. This field is empty or not returned when the last page is reached.
   * 
   * @example
   * eyJrIjoiZGFzaGJvYXJkcyJ9.0123456789abcdef012345
   */
  nextToken?: string;
  /**
   * @remarks
   * The unique identity of the request, used for tracing and troubleshooting.
   * 
   * @example
   * 0A1B2C3D-4E5F-6789-ABCD-EF0123456789
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      dashboards: 'Dashboards',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dashboards: { 'type': 'array', 'itemType': ListDashboardsResponseBodyDashboards },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.dashboards)) {
      $dara.Model.validateArray(this.dashboards);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

