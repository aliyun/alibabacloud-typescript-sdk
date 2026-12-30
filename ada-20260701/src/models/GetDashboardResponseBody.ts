// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDashboardResponseBodyDashboard extends $dara.Model {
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
   * The description of the dashboard. It can be up to 2,000 characters in length. If not set, an empty string is returned.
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
   * The latest saved version number of the dashboard, which monotonically increases starting from 1.
   * 
   * @example
   * 2
   */
  latestVersion?: string;
  /**
   * @remarks
   * The URL name of the dashboard. It must be unique within the same tenant, contain only lowercase letters, digits, underscores, and hyphens, and be 1 to 128 characters in length.
   * 
   * @example
   * revenue-dashboard
   */
  name?: string;
  /**
   * @remarks
   * The permission level of the current caller for the dashboard. Valid values: OWNER (owner, including the override permission of the primary account administrator), EDIT (editable), and READ (read-only).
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
   * The concurrency control revision of the dashboard, which is an opaque string. You must pass this value as is to ExpectedRevision when performing subsequent write operations.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef.2
   */
  revision?: string;
  /**
   * @remarks
   * The temporary signed access URL for the dashboard thumbnail (WebP image, recommended size 1200×630, no pixel size limit on the server). This field is not returned if the thumbnail has not been generated. In standard metadata and list queries, the `READ` role only reads the published version, while the `OWNER` or `EDIT` role prioritizes the latest version and falls back to the published version if the image is missing. When `DashboardVersion` is specified in `GetDashboard(IncludeContent=true)`, only the target snapshot is signed (no fallback if the image is missing, and the `READ` role can only read the published version). When a thumbnail is bound in the `UpdateDashboard` response, the bound thumbnail is directly signed.
   * 
   * @example
   * https://example-bucket.oss-cn-hangzhou.aliyuncs.com/snapshot-thumbnail/demo.webp
   */
  thumbnailUrl?: string;
  /**
   * @remarks
   * The display title of the dashboard, which is 1 to 128 characters in length.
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

export class GetDashboardResponseBodyQueries extends $dara.Model {
  /**
   * @remarks
   * The data source connector ID.
   * 
   * @example
   * conn_0123456789abcdef
   */
  connectorId?: string;
  /**
   * @remarks
   * The data update time.
   * 
   * @example
   * 1795140360000
   */
  dataUpdateTime?: number;
  /**
   * @remarks
   * The SQL dialect.
   * 
   * @example
   * MYSQL
   */
  dialect?: string;
  /**
   * @remarks
   * The JSON string for the execution configuration.
   * 
   * @example
   * {"params":[],"variables":[{"name":"region","type":"STRING"}],"filterBindings":[{"filterId":"region","paramName":"region"}],"outputContract":{"mode":"STRICT","columns":[{"name":"revenue","physicalType":"DECIMAL","nullable":false,"role":"MEASURE"}]}}
   */
  executionConfig?: string;
  /**
   * @remarks
   * The list of filter bindings.
   * 
   * @example
   * [{"filterId":"region","paramName":"region"}]
   */
  filterBindings?: any;
  /**
   * @remarks
   * The output contract.
   * 
   * @example
   * {"mode":"STRICT","columns":[{"name":"revenue","physicalType":"DECIMAL","nullable":false,"role":"MEASURE"}]}
   */
  outputContract?: any;
  /**
   * @remarks
   * The pinned execution ID.
   * 
   * @example
   * dqe_exampleOpaqueExecutionToken01
   */
  pinnedExecutionId?: string;
  /**
   * @remarks
   * The completion time of the pinned execution.
   * 
   * @example
   * 1795140270000
   */
  pinnedFinishedAt?: number;
  /**
   * @remarks
   * The query ID.
   * 
   * @example
   * q_revenue_daily
   */
  queryId?: string;
  /**
   * @remarks
   * The SQL template for the query.
   * 
   * @example
   * SELECT dt, revenue FROM daily_revenue ORDER BY dt DESC LIMIT 30
   */
  sql?: string;
  static names(): { [key: string]: string } {
    return {
      connectorId: 'ConnectorId',
      dataUpdateTime: 'DataUpdateTime',
      dialect: 'Dialect',
      executionConfig: 'ExecutionConfig',
      filterBindings: 'FilterBindings',
      outputContract: 'OutputContract',
      pinnedExecutionId: 'PinnedExecutionId',
      pinnedFinishedAt: 'PinnedFinishedAt',
      queryId: 'QueryId',
      sql: 'Sql',
    };
  }

  static types(): { [key: string]: any } {
    return {
      connectorId: 'string',
      dataUpdateTime: 'number',
      dialect: 'string',
      executionConfig: 'string',
      filterBindings: 'any',
      outputContract: 'any',
      pinnedExecutionId: 'string',
      pinnedFinishedAt: 'number',
      queryId: 'string',
      sql: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDashboardResponseBody extends $dara.Model {
  /**
   * @remarks
   * The change source.
   * 
   * @example
   * MANUAL
   */
  changeOrigin?: string;
  /**
   * @remarks
   * The commit message for the version.
   * 
   * @example
   * Initialize revenue dashboard
   */
  commitMessage?: string;
  /**
   * @remarks
   * The secure runtime payload compiled by the server, which is returned when IncludeContent=true. It includes the htmlSource object, validated insight snippets, and contentHash. For the specific structure, refer to the supplementary description of response parameters.
   * 
   * @example
   * {"protocolVersion":1,"contentHash":"0123456789abcdef","htmlSource":{"html":"<!doctype html><html><head><title>Dashboard</title><script src=\"https://cdn.tailwindcss.com\"></script></head><body><main data-ada-node-id=\"root\"><h1>Revenue Overview Dashboard</h1></main></body></html>","queries":{"q_revenue_daily":{"queryId":"q_revenue_daily","allowedFields":["dt","revenue"]}}}}
   */
  content?: string;
  /**
   * @remarks
   * The dashboard metadata object, including the current permission and the concurrency control revision Revision.
   * 
   * @example
   * {"DashboardId":"dash_0123456789abcdef0123456789abcdef","Name":"revenue-dashboard","Title":"Revenue Overview Dashboard","Description":"Displays daily revenue and order trends for core channels.","LatestVersion":"2","PublishedVersion":"1","Permission":"OWNER","Revision":"dash_0123456789abcdef0123456789abcdef.2","GmtCreate":1795140000000,"GmtModified":1795140300000}
   */
  dashboard?: GetDashboardResponseBodyDashboard;
  /**
   * @remarks
   * The data update time.
   * 
   * @example
   * 1795140360000
   */
  dataUpdateTime?: number;
  /**
   * @remarks
   * The JSON string for the confirmed filter values.
   * 
   * @example
   * {}
   */
  filterValues?: string;
  /**
   * @remarks
   * The JSON string for the global filter definition.
   * 
   * @example
   * {}
   */
  filters?: string;
  /**
   * @remarks
   * The time when the version was created.
   * 
   * @example
   * 1795140000000
   */
  gmtCreate?: number;
  /**
   * @remarks
   * Indicates whether unpublished changes exist.
   * 
   * @example
   * true
   */
  hasUnpublishedChanges?: boolean;
  /**
   * @remarks
   * The JSON string for the insight slot configuration.
   * 
   * @example
   * []
   */
  insightSlots?: string;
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
   * The current published version number.
   * 
   * @example
   * 1
   */
  publishedVersion?: string;
  /**
   * @remarks
   * The list of query configurations and pinned references.
   * 
   * @example
   * [{"QueryId":"q_revenue_daily","FilterBindings":[{"filterId":"region","paramName":"region"}],"OutputContract":{"mode":"STRICT","columns":[{"name":"revenue","physicalType":"DECIMAL","nullable":false,"role":"MEASURE"}]},"PinnedExecutionId":"dqe_exampleOpaqueExecutionToken01","PinnedFinishedAt":1795140270000,"DataUpdateTime":1795140360000}]
   */
  queries?: GetDashboardResponseBodyQueries[];
  /**
   * @remarks
   * The refresh interval in seconds.
   * 
   * @example
   * 10
   */
  refreshIntervalSeconds?: number;
  /**
   * @remarks
   * The refresh policy.
   * 
   * @example
   * INTERVAL
   */
  refreshPolicy?: string;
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
   * The source version number for the restoration.
   * 
   * @example
   * 1
   */
  restoredFromVersion?: string;
  /**
   * @remarks
   * The JSON string for the author source code.
   * 
   * @example
   * {"schemaVersion":2,"changeOrigin":"MANUAL","html":"<!doctype html><html><head><title>Dashboard</title><script src=\"https://cdn.tailwindcss.com\"></script></head><body><main data-ada-node-id=\"root\"><h1>Revenue Overview Dashboard</h1></main></body></html>","descriptor":{"metadata":{"timeZone":"Asia/Shanghai","viewMode":"snapshot"},"theme":{"themeId":"operating-ledger","themeVersion":1,"colorMode":"LIGHT"},"filters":[],"queries":[],"analysis":{"modules":[]},"insightSlots":[]}}
   */
  source?: string;
  /**
   * @remarks
   * The time zone.
   * 
   * @example
   * Asia/Shanghai
   */
  timeZone?: string;
  /**
   * @remarks
   * The actual returned version number.
   * 
   * @example
   * 2
   */
  version?: string;
  /**
   * @remarks
   * The view mode.
   * 
   * @example
   * SNAPSHOT
   */
  viewMode?: string;
  static names(): { [key: string]: string } {
    return {
      changeOrigin: 'ChangeOrigin',
      commitMessage: 'CommitMessage',
      content: 'Content',
      dashboard: 'Dashboard',
      dataUpdateTime: 'DataUpdateTime',
      filterValues: 'FilterValues',
      filters: 'Filters',
      gmtCreate: 'GmtCreate',
      hasUnpublishedChanges: 'HasUnpublishedChanges',
      insightSlots: 'InsightSlots',
      permission: 'Permission',
      publishedVersion: 'PublishedVersion',
      queries: 'Queries',
      refreshIntervalSeconds: 'RefreshIntervalSeconds',
      refreshPolicy: 'RefreshPolicy',
      requestId: 'RequestId',
      restoredFromVersion: 'RestoredFromVersion',
      source: 'Source',
      timeZone: 'TimeZone',
      version: 'Version',
      viewMode: 'ViewMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      changeOrigin: 'string',
      commitMessage: 'string',
      content: 'string',
      dashboard: GetDashboardResponseBodyDashboard,
      dataUpdateTime: 'number',
      filterValues: 'string',
      filters: 'string',
      gmtCreate: 'number',
      hasUnpublishedChanges: 'boolean',
      insightSlots: 'string',
      permission: 'string',
      publishedVersion: 'string',
      queries: { 'type': 'array', 'itemType': GetDashboardResponseBodyQueries },
      refreshIntervalSeconds: 'number',
      refreshPolicy: 'string',
      requestId: 'string',
      restoredFromVersion: 'string',
      source: 'string',
      timeZone: 'string',
      version: 'string',
      viewMode: 'string',
    };
  }

  validate() {
    if(this.dashboard && typeof (this.dashboard as any).validate === 'function') {
      (this.dashboard as any).validate();
    }
    if(Array.isArray(this.queries)) {
      $dara.Model.validateArray(this.queries);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

