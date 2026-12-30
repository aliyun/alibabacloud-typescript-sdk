// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDashboardRequest extends $dara.Model {
  /**
   * @remarks
   * The commit message for the version.
   * 
   * @example
   * Adjusted the auto-refresh interval to 30 seconds
   */
  commitMessage?: string;
  /**
   * @remarks
   * The ID of the dashboard.
   * 
   * This parameter is required.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef
   */
  dashboardId?: string;
  /**
   * @remarks
   * The new description of the dashboard. The description can be up to 2,000 characters in length. Pass an empty string to clear the description.
   * 
   * @example
   * Displays quarterly revenue and year-over-year changes by region
   */
  description?: string;
  /**
   * @remarks
   * The current `Revision` of the dashboard, passed as-is for optimistic lock validation. Returns `409 Conflict.ResourceVersion` if the version does not match.
   * 
   * This parameter is required.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef.2
   */
  expectedRevision?: string;
  /**
   * @remarks
   * The confirmed filter values JSON string.
   * 
   * @example
   * {"region":"cn-hangzhou"}
   */
  filterValues?: string;
  /**
   * @remarks
   * The URL name.
   * 
   * @example
   * revenue-overview
   */
  name?: string;
  /**
   * @remarks
   * The partial change patch JSON string.
   * 
   * @example
   * {"meta":{"refreshIntervalSeconds":30}}
   */
  patch?: string;
  /**
   * @remarks
   * The inline author source code JSON string.
   * 
   * @example
   * {"schemaVersion":2,"changeOrigin":"MANUAL","html":"<!doctype html><html><head><title>Dashboard</title><script src=\"https://cdn.tailwindcss.com\"></script></head><body><main data-ada-node-id=\"root\"><h1>Revenue Overview Dashboard</h1></main></body></html>","descriptor":{"metadata":{"timeZone":"Asia/Shanghai","viewMode":"snapshot"},"theme":{"themeId":"operating-ledger","themeVersion":1,"colorMode":"LIGHT"},"filters":[],"queries":[],"analysis":{"modules":[]},"insightSlots":[]}}
   */
  source?: string;
  /**
   * @remarks
   * The `dsu_`-prefixed upload ticket ID returned by `CreateDashboardSourceUpload`. Used to create a new version for large source code. Mutually exclusive with `Source` and `Patch` (choose one of the three).
   * 
   * @example
   * dsu_exampleUploadTicketPayload.0123456789abcdef0123456789abcdef0123456789a
   */
  sourceUploadId?: string;
  /**
   * @remarks
   * The `dsu_`-prefixed upload ticket ID returned by `CreateDashboardSourceUpload` (with `Purpose=THUMBNAIL`). Used to persistently bind a WebP thumbnail to the dashboard. Mutually exclusive with `Source`, `SourceUploadId`, and `Patch`. When passed alone, it requires `EDIT` or `OWNER` permissions and a matching `ExpectedRevision`. It does not increment the `Revision` or create a new version (`ExpectedRevision` only prevents changes to the dashboard body; concurrent double-writes within the same version follow a last-write-wins rule, and cross-version writes do not overwrite each other. If the result is unknown, read back the target version first by calling `GetDashboard(IncludeContent=true, DashboardVersion=...)`). It can be combined with `Name`, `Title`, or `Description` (passing `Name` only increments the `Revision`, while passing `Title` or `Description` creates a new version and increments the `Revision`. If `ThumbnailVersion` is omitted, the former binds to the current latest version, and the latter binds to the newly created version). During the binding phase, the actual object size (≤ 512 KiB) and RIFF/WEBP file header are validated, and the response directly signs the thumbnail bound in this request.
   * 
   * @example
   * dsu_exampleThumbnailUploadTicket.0123456789abcdef0123456789abcdef0123456789a
   */
  thumbnailUploadId?: string;
  /**
   * @remarks
   * The dashboard version number to which the thumbnail is bound. Valid only when `ThumbnailUploadId` is also passed. If omitted: binding alone or combined with `Name` binds to the current latest version, while combined with `Title` or `Description` binds to the newly created version. If explicitly specified, it must be an existing version of the same tenant and dashboard prior to this update.
   * 
   * @example
   * 2
   */
  thumbnailVersion?: string;
  /**
   * @remarks
   * The new display title of the dashboard. The title must be 1 to 128 characters in length and cannot contain only whitespace characters.
   * 
   * @example
   * Revenue Overview Dashboard (Quarterly)
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      commitMessage: 'CommitMessage',
      dashboardId: 'DashboardId',
      description: 'Description',
      expectedRevision: 'ExpectedRevision',
      filterValues: 'FilterValues',
      name: 'Name',
      patch: 'Patch',
      source: 'Source',
      sourceUploadId: 'SourceUploadId',
      thumbnailUploadId: 'ThumbnailUploadId',
      thumbnailVersion: 'ThumbnailVersion',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commitMessage: 'string',
      dashboardId: 'string',
      description: 'string',
      expectedRevision: 'string',
      filterValues: 'string',
      name: 'string',
      patch: 'string',
      source: 'string',
      sourceUploadId: 'string',
      thumbnailUploadId: 'string',
      thumbnailVersion: 'string',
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

