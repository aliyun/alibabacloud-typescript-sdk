// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSatelliteExtensionResponseBodyExtensionMcpAuth extends $dara.Model {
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

export class UpdateSatelliteExtensionResponseBodyExtensionMcp extends $dara.Model {
  /**
   * @remarks
   * The authentication configuration for accessing the MCP server.
   */
  auth?: UpdateSatelliteExtensionResponseBodyExtensionMcpAuth;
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
      auth: UpdateSatelliteExtensionResponseBodyExtensionMcpAuth,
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

export class UpdateSatelliteExtensionResponseBodyExtensionToolPolicies extends $dara.Model {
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

export class UpdateSatelliteExtensionResponseBodyExtension extends $dara.Model {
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
   * The mode used for tools that are not listed in toolPolicies. Valid values: auto, hil, and disabled.
   * 
   * @example
   * disabled
   */
  defaultToolMode?: string;
  /**
   * @remarks
   * The description of the extension. If not set, the value is an empty string.
   * 
   * @example
   * Internal Jira MCP service
   */
  description?: string;
  /**
   * @remarks
   * The display name. If not set, the value is an empty string.
   * 
   * @example
   * Jira
   */
  displayName?: string;
  /**
   * @remarks
   * Indicates whether the extension is enabled.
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
  mcp?: UpdateSatelliteExtensionResponseBodyExtensionMcp;
  /**
   * @remarks
   * The mode settings for an individual tool.
   */
  toolPolicies?: UpdateSatelliteExtensionResponseBodyExtensionToolPolicies[];
  /**
   * @remarks
   * The type of the extension. Currently, the value is mcp.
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
      mcp: UpdateSatelliteExtensionResponseBodyExtensionMcp,
      toolPolicies: { 'type': 'array', 'itemType': UpdateSatelliteExtensionResponseBodyExtensionToolPolicies },
      type: 'string',
      updateTime: 'string',
    };
  }

  validate() {
    if(this.mcp && typeof (this.mcp as any).validate === 'function') {
      (this.mcp as any).validate();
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

export class UpdateSatelliteExtensionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The version of the updated extension configuration. You can compare this version with the appliedConfigRevision returned by GetSatelliteExtension to determine whether the machine has applied the configuration.
   * 
   * @example
   * 8
   */
  configRevision?: number;
  /**
   * @remarks
   * The updated extension configuration, excluding the running status.
   */
  extension?: UpdateSatelliteExtensionResponseBodyExtension;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 0E5B3C2A-1D4F-4A6B-8C9D-7E1F2A3B4C5D
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      configRevision: 'configRevision',
      extension: 'extension',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configRevision: 'number',
      extension: UpdateSatelliteExtensionResponseBodyExtension,
      requestId: 'string',
    };
  }

  validate() {
    if(this.extension && typeof (this.extension as any).validate === 'function') {
      (this.extension as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

