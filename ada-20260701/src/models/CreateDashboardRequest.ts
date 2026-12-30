// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDashboardRequest extends $dara.Model {
  /**
   * @remarks
   * The commit message for the initial version. It can be up to 1,024 characters in length.
   * 
   * @example
   * Initialize the revenue overview dashboard
   */
  commitMessage?: string;
  /**
   * @remarks
   * The description of the dashboard. It can be up to 2,000 characters in length.
   * 
   * @example
   * Displays the daily revenue and order trends of core channels
   */
  description?: string;
  /**
   * @remarks
   * The initially confirmed filter value mapping as a JSON object string, where the key is filterId. The size cannot exceed 2 MiB. If this parameter is not provided, the default filter values are used. If it has already been provided through the uploaded envelope, do not pass it again.
   * 
   * @example
   * {"region":"cn-hangzhou"}
   */
  filterValues?: string;
  /**
   * @remarks
   * The URL name of the dashboard, which must be unique within the current tenant. It supports only lowercase letters, digits, underscores (`_`), and hyphens (`-`), and must be 1 to 128 characters in length. If this parameter is not provided, the server-generated DashboardId is used by default.
   * 
   * @example
   * revenue-dashboard
   */
  name?: string;
  /**
   * @remarks
   * The inline dashboard author source JSON string. The size cannot exceed 2 MiB. You must specify either this parameter or SourceUploadId, but not both. For specific fields, refer to the supplementary description of request parameters.
   * 
   * @example
   * {"schemaVersion":2,"changeOrigin":"MANUAL","html":"<!doctype html><html><head><title>Dashboard</title><script src=\\"https://cdn.tailwindcss.com\\"></script></head><body><main data-ada-node-id=\\"root\\"><h1>Revenue overview dashboard</h1></main></body></html>","descriptor":{"metadata":{"timeZone":"Asia/Shanghai","viewMode":"snapshot"},"theme":{"themeId":"operating-ledger","themeVersion":1,"colorMode":"LIGHT"},"filters":[],"queries":[],"analysis":{"modules":[]},"insightSlots":[]}}
   */
  source?: string;
  /**
   * @remarks
   * The ID of the ticket obtained through CreateDashboardSourceUpload and used to complete the upload. You must specify either this parameter or Source, but not both. Repeated calls using the same ticket are idempotent and return the created dashboard.
   * 
   * @example
   * dsu_exampleUploadTicketPayload.0123456789abcdef0123456789abcdef0123456789a
   */
  sourceUploadId?: string;
  /**
   * @remarks
   * The display title of the dashboard. It must be 1 to 128 characters in length and cannot contain only whitespace characters.
   * 
   * This parameter is required.
   * 
   * @example
   * Revenue overview dashboard
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      commitMessage: 'CommitMessage',
      description: 'Description',
      filterValues: 'FilterValues',
      name: 'Name',
      source: 'Source',
      sourceUploadId: 'SourceUploadId',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commitMessage: 'string',
      description: 'string',
      filterValues: 'string',
      name: 'string',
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

