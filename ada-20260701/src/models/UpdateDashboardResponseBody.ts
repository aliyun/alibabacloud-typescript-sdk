// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDashboardResponseBodyDashboard extends $dara.Model {
  /**
   * @remarks
   * The ID of the dashboard.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef
   */
  dashboardId?: string;
  /**
   * @remarks
   * The dashboard description.
   * 
   * @example
   * Displays daily revenue and order trends for core channels
   */
  description?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 1795140000000
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The last modified time.
   * 
   * @example
   * 1795140300000
   */
  gmtModified?: number;
  /**
   * @remarks
   * The latest version number.
   * 
   * @example
   * 2
   */
  latestVersion?: string;
  /**
   * @remarks
   * The URL name.
   * 
   * @example
   * revenue-dashboard
   */
  name?: string;
  /**
   * @remarks
   * The current permission.
   * 
   * @example
   * OWNER
   */
  permission?: string;
  /**
   * @remarks
   * The published version number.
   * 
   * @example
   * 1
   */
  publishedVersion?: string;
  /**
   * @remarks
   * The concurrency control version number.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef.2
   */
  revision?: string;
  /**
   * @remarks
   * The temporary signed access URL for the dashboard thumbnail (WebP image, recommended size 1200×630, no pixel size limit enforced by the server). Not returned if no thumbnail has been generated. In common metadata and list queries: `READ` only reads the published version; `OWNER` and `EDIT` prioritize reading the latest version and fall back to the published version if the image is missing. In `GetDashboard(IncludeContent=true)` with a specified `DashboardVersion`, only the target snapshot is signed (no fallback if the image is missing, and `READ` can only read the published version). In `UpdateDashboard`, the response for binding a thumbnail directly signs the thumbnail bound in this request.
   * 
   * @example
   * https://example-bucket.oss-cn-hangzhou.aliyuncs.com/snapshot-thumbnail/demo.webp
   */
  thumbnailUrl?: string;
  /**
   * @remarks
   * The display title.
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

export class UpdateDashboardResponseBody extends $dara.Model {
  /**
   * @remarks
   * The dashboard metadata.
   * 
   * @example
   * {"DashboardId":"dash_0123456789abcdef0123456789abcdef","Name":"revenue-overview","Title":"Revenue Overview Dashboard (Quarterly)","Description":"Displays quarterly revenue and year-over-year changes by region.","LatestVersion":"2","PublishedVersion":"1","Permission":"OWNER","Revision":"dash_0123456789abcdef0123456789abcdef.3","GmtCreate":1795140000000,"GmtModified":1795140600000}
   */
  dashboard?: UpdateDashboardResponseBodyDashboard;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0A1B2C3D-4E5F-6789-ABCD-EF0123456789
   */
  requestId?: string;
  /**
   * @remarks
   * The updated concurrency control version number.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef.3
   */
  revision?: string;
  /**
   * @remarks
   * The new version number.
   * 
   * @example
   * 3
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      dashboard: 'Dashboard',
      requestId: 'RequestId',
      revision: 'Revision',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dashboard: UpdateDashboardResponseBodyDashboard,
      requestId: 'string',
      revision: 'string',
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

