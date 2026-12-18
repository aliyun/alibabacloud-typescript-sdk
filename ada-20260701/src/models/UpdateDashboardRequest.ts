// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDashboardRequest extends $dara.Model {
  /**
   * @remarks
   * The version commit message.
   * 
   * @example
   * Adjust the auto-refresh interval to 30 seconds
   */
  commitMessage?: string;
  /**
   * @remarks
   * The dashboard ID.
   * 
   * This parameter is required.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef
   */
  dashboardId?: string;
  /**
   * @remarks
   * The new description of the dashboard. The length cannot exceed 2,000 characters. Pass an empty string to clear the description.
   * 
   * @example
   * Displays quarterly revenue and year-over-year changes by region
   */
  description?: string;
  /**
   * @remarks
   * Pass the current `Revision` of the dashboard as is for optimistic lock validation. If it does not match, a `409 Conflict.ResourceVersion` error is returned.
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
   * The `dsu_` prefixed upload ticket ID returned by `CreateDashboardSourceUpload`. It is used to create a new version for large source code. It is mutually exclusive with `Source` and `Patch` (choose one of the three).
   * 
   * @example
   * dsu_exampleUploadTicketPayload.0123456789abcdef0123456789abcdef0123456789a
   */
  sourceUploadId?: string;
  /**
   * @remarks
   * The new display title of the dashboard. The length is 1 to 128 characters. It cannot contain only whitespace characters.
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

