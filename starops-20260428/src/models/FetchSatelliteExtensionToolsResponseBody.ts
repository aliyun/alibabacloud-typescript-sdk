// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FetchSatelliteExtensionToolsResponseBodyMcpServerInfo extends $dara.Model {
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

export class FetchSatelliteExtensionToolsResponseBodyMcp extends $dara.Model {
  /**
   * @remarks
   * The MCP protocol version actually used.
   * 
   * @example
   * 2025-06-18
   */
  protocolVersion?: string;
  /**
   * @remarks
   * The service information self-reported by the MCP server.
   */
  serverInfo?: FetchSatelliteExtensionToolsResponseBodyMcpServerInfo;
  /**
   * @remarks
   * The transport method actually used. Valid values: streamable-http, sse.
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
      serverInfo: FetchSatelliteExtensionToolsResponseBodyMcpServerInfo,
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

export class FetchSatelliteExtensionToolsResponseBodySkippedTools extends $dara.Model {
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
   * The reason why the tool is not provided. Valid values: TASK_REQUIRED, INVALID_X_MCP_HEADER, DUPLICATE_NAME, INVALID_NAME, TOO_LARGE.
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

export class FetchSatelliteExtensionToolsResponseBodyTools extends $dara.Model {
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
   * The tool definition in the JSON text format of the MCP Tool object. Original numbers must be preserved during parsing.
   * 
   * @example
   * {"name":"search_issues","description":"Search issues.","inputSchema":{"type":"object"}}
   */
  toolJson?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'name',
      toolJson: 'toolJson',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

export class FetchSatelliteExtensionToolsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code. Examples: STARTUP_TIMEOUT (retrieval timed out), FETCH_BUSY (too many ongoing retrievals on the machine). If the retrieval is successful, an empty string is returned.
   * 
   * @example
   * STARTUP_TIMEOUT
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message. It is an English technical message of up to 2 KiB in size, in which credentials are replaced with ***. Callers must not parse its content. If the retrieval is successful, an empty string is returned.
   * 
   * @example
   * failed to connect to the MCP server: connection refused
   */
  errorMessage?: string;
  /**
   * @remarks
   * The ID of the machine that performs the retrieval.
   * 
   * @example
   * c-0123456789abcdef
   */
  machineId?: string;
  /**
   * @remarks
   * The connection information of the MCP server, which is for display purposes only.
   */
  mcp?: FetchSatelliteExtensionToolsResponseBodyMcp;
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
   * The tools that are not provided.
   */
  skippedTools?: FetchSatelliteExtensionToolsResponseBodySkippedTools[];
  /**
   * @remarks
   * The stage where the failure occurred. Valid values: CONFIG, START, INITIALIZE, LIST_TOOLS. If the retrieval is successful, an empty string is returned.
   * 
   * @example
   * INITIALIZE
   */
  stage?: string;
  /**
   * @remarks
   * The retrieval result. Valid values: READY (retrieval succeeded), ERROR (retrieval failed), UNSUPPORTED_TYPE (the machine does not support the extension type). Failures on the MCP server side, such as connection or authentication failures, are returned in this field while the HTTP status code remains 200.
   * 
   * @example
   * READY
   */
  status?: string;
  /**
   * @remarks
   * The retrieved tool catalog. If the retrieval fails, an empty array is returned.
   */
  tools?: FetchSatelliteExtensionToolsResponseBodyTools[];
  static names(): { [key: string]: string } {
    return {
      errorCode: 'errorCode',
      errorMessage: 'errorMessage',
      machineId: 'machineId',
      mcp: 'mcp',
      requestId: 'requestId',
      skippedTools: 'skippedTools',
      stage: 'stage',
      status: 'status',
      tools: 'tools',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
      machineId: 'string',
      mcp: FetchSatelliteExtensionToolsResponseBodyMcp,
      requestId: 'string',
      skippedTools: { 'type': 'array', 'itemType': FetchSatelliteExtensionToolsResponseBodySkippedTools },
      stage: 'string',
      status: 'string',
      tools: { 'type': 'array', 'itemType': FetchSatelliteExtensionToolsResponseBodyTools },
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

