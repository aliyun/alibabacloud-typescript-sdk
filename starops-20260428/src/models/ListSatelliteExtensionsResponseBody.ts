// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSatelliteExtensionsResponseBodyExtensionsMcpAuth extends $dara.Model {
  /**
   * @remarks
   * The authentication information. The saved credentials are returned as-is.
   * 
   * @example
   * {"token":"example-token"}
   */
  keyInfo?: { [key: string]: string };
  /**
   * @remarks
   * The authentication method. Valid values: bearer and basic.
   * 
   * @example
   * bearer
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      keyInfo: 'keyInfo',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyInfo: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      type: 'string',
    };
  }

  validate() {
    if(this.keyInfo) {
      $dara.Model.validateMap(this.keyInfo);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSatelliteExtensionsResponseBodyExtensionsMcp extends $dara.Model {
  /**
   * @remarks
   * The authentication configuration for accessing the MCP server.
   */
  auth?: ListSatelliteExtensionsResponseBodyExtensionsMcpAuth;
  /**
   * @remarks
   * The additional request headers used when connecting to the MCP server. The key is the header name.
   * 
   * @example
   * {"X-Custom-Header":"example-value"}
   */
  headers?: { [key: string]: string };
  /**
   * @remarks
   * The URL of the MCP server.
   * 
   * @example
   * https://mcp.example.com/mcp
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      auth: 'auth',
      headers: 'headers',
      url: 'url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      auth: ListSatelliteExtensionsResponseBodyExtensionsMcpAuth,
      headers: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      url: 'string',
    };
  }

  validate() {
    if(this.auth && typeof (this.auth as any).validate === 'function') {
      (this.auth as any).validate();
    }
    if(this.headers) {
      $dara.Model.validateMap(this.headers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSatelliteExtensionsResponseBodyExtensionsStateMcpServerInfo extends $dara.Model {
  /**
   * @remarks
   * The name of the MCP server.
   * 
   * @example
   * jira-mcp
   */
  name?: string;
  /**
   * @remarks
   * The version of the MCP server.
   * 
   * @example
   * 1.2.0
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSatelliteExtensionsResponseBodyExtensionsStateMcp extends $dara.Model {
  /**
   * @remarks
   * The actual MCP protocol version used.
   * 
   * @example
   * 2025-06-18
   */
  protocolVersion?: string;
  /**
   * @remarks
   * The service information self-reported by the MCP server.
   */
  serverInfo?: ListSatelliteExtensionsResponseBodyExtensionsStateMcpServerInfo;
  /**
   * @remarks
   * The actual transport method used. Valid values: streamable-http and sse.
   * 
   * @example
   * streamable-http
   */
  transport?: string;
  static names(): { [key: string]: string } {
    return {
      protocolVersion: 'protocolVersion',
      serverInfo: 'serverInfo',
      transport: 'transport',
    };
  }

  static types(): { [key: string]: any } {
    return {
      protocolVersion: 'string',
      serverInfo: ListSatelliteExtensionsResponseBodyExtensionsStateMcpServerInfo,
      transport: 'string',
    };
  }

  validate() {
    if(this.serverInfo && typeof (this.serverInfo as any).validate === 'function') {
      (this.serverInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSatelliteExtensionsResponseBodyExtensionsStateSkippedTools extends $dara.Model {
  /**
   * @remarks
   * The name of the tool.
   * 
   * @example
   * long_export
   */
  name?: string;
  /**
   * @remarks
   * The reason why the tool is not provided. Valid values: TASK_REQUIRED, INVALID_X_MCP_HEADER, DUPLICATE_NAME, INVALID_NAME, and TOO_LARGE.
   * 
   * @example
   * TASK_REQUIRED
   */
  reason?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      reason: 'reason',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      reason: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSatelliteExtensionsResponseBodyExtensionsStateTools extends $dara.Model {
  /**
   * @remarks
   * The effective mode of the tool. Valid values: auto, hil, and disabled.
   * 
   * @example
   * hil
   */
  effectiveMode?: string;
  /**
   * @remarks
   * The name of the tool.
   * 
   * @example
   * search_issues
   */
  name?: string;
  /**
   * @remarks
   * The tool definition, which is the JSON text of the MCP Tool object. Preserve the original numbers when parsing.
   * 
   * @example
   * {"name":"search_issues","description":"Search issues.","inputSchema":{"type":"object"}}
   */
  toolJson?: string;
  static names(): { [key: string]: string } {
    return {
      effectiveMode: 'effectiveMode',
      name: 'name',
      toolJson: 'toolJson',
    };
  }

  static types(): { [key: string]: any } {
    return {
      effectiveMode: 'string',
      name: 'string',
      toolJson: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSatelliteExtensionsResponseBodyExtensionsState extends $dara.Model {
  /**
   * @remarks
   * The time when the tool catalog was last successfully read. The time is in ISO 8601 format (UTC) and accurate to seconds. The value is an empty string if the catalog has never been successfully read.
   * 
   * @example
   * 2026-10-13T08:04:58Z
   */
  catalogAt?: string;
  /**
   * @remarks
   * The error code. The value is an empty string if no error occurs.
   * 
   * @example
   * STARTUP_TIMEOUT
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message, which is a technical message in English and does not exceed 2 KiB. Credentials in the message are replaced with ***. Callers must not parse the content. The value is an empty string if no error occurs.
   * 
   * @example
   * failed to connect to the MCP server: connection refused
   */
  errorMessage?: string;
  /**
   * @remarks
   * The connection information of the MCP server, which is for display purposes only.
   */
  mcp?: ListSatelliteExtensionsResponseBodyExtensionsStateMcp;
  /**
   * @remarks
   * The tools that are not provided.
   */
  skippedTools?: ListSatelliteExtensionsResponseBodyExtensionsStateSkippedTools[];
  /**
   * @remarks
   * The current stage. Valid values: CONFIG, START, INITIALIZE, and LIST_TOOLS. If the status is STARTING, this field indicates the current stage. If the status is ERROR, this field indicates the failed stage. The value is an empty string in other statuses.
   * 
   * @example
   * LIST_TOOLS
   */
  stage?: string;
  /**
   * @remarks
   * The running status. Valid values: STARTING (connecting), READY (ready), ERROR (error occurred), DISABLED (disabled), and UNSUPPORTED_TYPE (the machine does not support the extension type).
   * 
   * @example
   * READY
   */
  status?: string;
  /**
   * @remarks
   * The tool catalog that was last successfully read. If the status is not READY, the catalog may be outdated. Refer to catalogAt for the actual time.
   */
  tools?: ListSatelliteExtensionsResponseBodyExtensionsStateTools[];
  static names(): { [key: string]: string } {
    return {
      catalogAt: 'catalogAt',
      errorCode: 'errorCode',
      errorMessage: 'errorMessage',
      mcp: 'mcp',
      skippedTools: 'skippedTools',
      stage: 'stage',
      status: 'status',
      tools: 'tools',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalogAt: 'string',
      errorCode: 'string',
      errorMessage: 'string',
      mcp: ListSatelliteExtensionsResponseBodyExtensionsStateMcp,
      skippedTools: { 'type': 'array', 'itemType': ListSatelliteExtensionsResponseBodyExtensionsStateSkippedTools },
      stage: 'string',
      status: 'string',
      tools: { 'type': 'array', 'itemType': ListSatelliteExtensionsResponseBodyExtensionsStateTools },
    };
  }

  validate() {
    if(this.mcp && typeof (this.mcp as any).validate === 'function') {
      (this.mcp as any).validate();
    }
    if(Array.isArray(this.skippedTools)) {
      $dara.Model.validateArray(this.skippedTools);
    }
    if(Array.isArray(this.tools)) {
      $dara.Model.validateArray(this.tools);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSatelliteExtensionsResponseBodyExtensionsToolPolicies extends $dara.Model {
  /**
   * @remarks
   * The target mode of the tool. Valid values: auto, hil, and disabled.
   * 
   * @example
   * auto
   */
  mode?: string;
  /**
   * @remarks
   * The name of the tool.
   * 
   * @example
   * search_issues
   */
  toolName?: string;
  static names(): { [key: string]: string } {
    return {
      mode: 'mode',
      toolName: 'toolName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mode: 'string',
      toolName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSatelliteExtensionsResponseBodyExtensions extends $dara.Model {
  /**
   * @remarks
   * The creation time. The time is in ISO 8601 format (UTC) and accurate to seconds.
   * 
   * @example
   * 2026-10-13T08:00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The mode used by tools not listed in toolPolicies. Valid values: auto, hil, and disabled.
   * 
   * @example
   * disabled
   */
  defaultToolMode?: string;
  /**
   * @remarks
   * The description of the extension. The value is an empty string if not set.
   * 
   * @example
   * Internal Jira MCP service
   */
  description?: string;
  /**
   * @remarks
   * The display name. The value is an empty string if not set.
   * 
   * @example
   * Jira
   */
  displayName?: string;
  /**
   * @remarks
   * Specifies whether the extension is enabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The name of the extension.
   * 
   * @example
   * jira
   */
  extensionName?: string;
  /**
   * @remarks
   * The connection configuration of the MCP server, including the saved authentication credentials.
   */
  mcp?: ListSatelliteExtensionsResponseBodyExtensionsMcp;
  /**
   * @remarks
   * The running status of the extension, which is asynchronously reported by the machine and may lag behind the current configuration. To determine whether the current configuration is applied, check appliedConfigRevision. The value is an empty object if the machine has not reported the extension.
   */
  state?: ListSatelliteExtensionsResponseBodyExtensionsState;
  /**
   * @remarks
   * The mode settings for individual tools.
   */
  toolPolicies?: ListSatelliteExtensionsResponseBodyExtensionsToolPolicies[];
  /**
   * @remarks
   * The extension type. The current valid value is mcp.
   * 
   * @example
   * mcp
   */
  type?: string;
  /**
   * @remarks
   * The last update time. The time is in ISO 8601 format (UTC) and accurate to seconds.
   * 
   * @example
   * 2026-10-13T08:00:00Z
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      createTime: 'createTime',
      defaultToolMode: 'defaultToolMode',
      description: 'description',
      displayName: 'displayName',
      enabled: 'enabled',
      extensionName: 'extensionName',
      mcp: 'mcp',
      state: 'state',
      toolPolicies: 'toolPolicies',
      type: 'type',
      updateTime: 'updateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      defaultToolMode: 'string',
      description: 'string',
      displayName: 'string',
      enabled: 'boolean',
      extensionName: 'string',
      mcp: ListSatelliteExtensionsResponseBodyExtensionsMcp,
      state: ListSatelliteExtensionsResponseBodyExtensionsState,
      toolPolicies: { 'type': 'array', 'itemType': ListSatelliteExtensionsResponseBodyExtensionsToolPolicies },
      type: 'string',
      updateTime: 'string',
    };
  }

  validate() {
    if(this.mcp && typeof (this.mcp as any).validate === 'function') {
      (this.mcp as any).validate();
    }
    if(this.state && typeof (this.state as any).validate === 'function') {
      (this.state as any).validate();
    }
    if(Array.isArray(this.toolPolicies)) {
      $dara.Model.validateArray(this.toolPolicies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSatelliteExtensionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The latest applied configuration version reported by the machine. The value is 0 if no report is received.
   * 
   * @example
   * 6
   */
  appliedConfigRevision?: number;
  /**
   * @remarks
   * The current extension configuration version of the environment agent. The version increases when any extension is created, updated, deleted, or rechecked.
   * 
   * @example
   * 7
   */
  configRevision?: number;
  /**
   * @remarks
   * All extensions under the environment agent, sorted by extensionName. Each environment agent supports up to 16 extensions.
   */
  extensions?: ListSatelliteExtensionsResponseBodyExtensions[];
  /**
   * @remarks
   * The ID of the currently bound machine. The value is an empty string if no machine is bound.
   * 
   * @example
   * c-0123456789abcdef
   */
  machineId?: string;
  /**
   * @remarks
   * Indicates whether the currently bound machine is online. Valid values: ONLINE, OFFLINE, and UNKNOWN. The value is UNKNOWN if no machine is bound or the online status is temporarily unavailable. A machine may be offline even when the syncStatus is SYNCED. Refer to this field for confirmation.
   * 
   * @example
   * ONLINE
   */
  machinePresence?: string;
  /**
   * @remarks
   * The time when the machine last reported the extension status. The time is in ISO 8601 format (UTC) and accurate to seconds. The value is an empty string if no report is received.
   * 
   * @example
   * 2026-10-13T08:05:00Z
   */
  reportedAt?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0E5B3C2A-1D4F-4A6B-8C9D-7E1F2A3B4C5D
   */
  requestId?: string;
  /**
   * @remarks
   * The configuration synchronization status. Valid values: SYNCED (the machine has applied the current configuration), PENDING (waiting for the machine to apply the configuration), OFFLINE (the machine is offline), and NO_MACHINE (no machine is bound).
   * 
   * @example
   * PENDING
   */
  syncStatus?: string;
  static names(): { [key: string]: string } {
    return {
      appliedConfigRevision: 'appliedConfigRevision',
      configRevision: 'configRevision',
      extensions: 'extensions',
      machineId: 'machineId',
      machinePresence: 'machinePresence',
      reportedAt: 'reportedAt',
      requestId: 'requestId',
      syncStatus: 'syncStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appliedConfigRevision: 'number',
      configRevision: 'number',
      extensions: { 'type': 'array', 'itemType': ListSatelliteExtensionsResponseBodyExtensions },
      machineId: 'string',
      machinePresence: 'string',
      reportedAt: 'string',
      requestId: 'string',
      syncStatus: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.extensions)) {
      $dara.Model.validateArray(this.extensions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

