// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePolarClawPluginsResponseBodyDiagnostics extends $dara.Model {
  /**
   * @remarks
   * The level of the diagnostic information. Valid values: `error` and `warn`.
   * 
   * @example
   * warn
   */
  level?: string;
  /**
   * @remarks
   * The details of the diagnostic information.
   * 
   * @example
   * loaded without install/load-path provenance; treat as untracked local code
   */
  message?: string;
  /**
   * @remarks
   * The ID of the associated plugin.
   * 
   * @example
   * openclaw-lark
   */
  pluginId?: string;
  /**
   * @remarks
   * The path to the source file of the associated plugin.
   * 
   * @example
   * /home/node/.openclaw/extensions/openclaw-lark/index.js
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      level: 'Level',
      message: 'Message',
      pluginId: 'PluginId',
      source: 'Source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      level: 'string',
      message: 'string',
      pluginId: 'string',
      source: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePolarClawPluginsResponseBodyPlugins extends $dara.Model {
  /**
   * @remarks
   * The list of provided channel IDs. An empty array indicates no channel IDs.
   */
  channelIds?: string[];
  /**
   * @remarks
   * The description of the plugin.
   * 
   * @example
   * Lark/Feishu channel plugin with im/doc/wiki/drive/task/calendar tools
   */
  description?: string;
  /**
   * @remarks
   * The error message. A missing value indicates no error.
   * 
   * @example
   * null
   */
  error?: string;
  /**
   * @remarks
   * The format of the plugin. This can be an empty string.
   * 
   * @example
   * openclaw
   */
  format?: string;
  /**
   * @remarks
   * The plugin ID.
   * 
   * @example
   * openclaw-lark
   */
  id?: string;
  /**
   * @remarks
   * The display name of the plugin.
   * 
   * @example
   * Feishu
   */
  name?: string;
  /**
   * @remarks
   * The origin. Valid values: `bundled` (built-in), `global` (global), and `user-install` (user-installed).
   * 
   * @example
   * global
   */
  origin?: string;
  /**
   * @remarks
   * The list of provided provider IDs. An empty array indicates no provider IDs.
   */
  providerIds?: string[];
  /**
   * @remarks
   * The path to the plugin entry file.
   * 
   * @example
   * /home/node/.openclaw/extensions/openclaw-lark/index.js
   */
  source?: string;
  /**
   * @remarks
   * The status of the plugin. Valid values: `loaded`, `disabled`, and `error`.
   * 
   * @example
   * loaded
   */
  status?: string;
  /**
   * @remarks
   * The version number.
   * 
   * @example
   * 2026.4.7
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      channelIds: 'ChannelIds',
      description: 'Description',
      error: 'Error',
      format: 'Format',
      id: 'Id',
      name: 'Name',
      origin: 'Origin',
      providerIds: 'ProviderIds',
      source: 'Source',
      status: 'Status',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channelIds: { 'type': 'array', 'itemType': 'string' },
      description: 'string',
      error: 'string',
      format: 'string',
      id: 'string',
      name: 'string',
      origin: 'string',
      providerIds: { 'type': 'array', 'itemType': 'string' },
      source: 'string',
      status: 'string',
      version: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.channelIds)) {
      $dara.Model.validateArray(this.channelIds);
    }
    if(Array.isArray(this.providerIds)) {
      $dara.Model.validateArray(this.providerIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePolarClawPluginsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The application ID.
   * 
   * @example
   * pa-**************
   */
  applicationId?: string;
  /**
   * @remarks
   * The response status code.
   * 
   * @example
   * 200
   */
  code?: number;
  /**
   * @remarks
   * The list of diagnostic information.
   */
  diagnostics?: DescribePolarClawPluginsResponseBodyDiagnostics[];
  /**
   * @remarks
   * The response message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The list of plugins.
   */
  plugins?: DescribePolarClawPluginsResponseBodyPlugins[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 2281C6C9-CBAB-1AFD-8400-670750CF6025_2212
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      applicationId: 'ApplicationId',
      code: 'Code',
      diagnostics: 'Diagnostics',
      message: 'Message',
      plugins: 'Plugins',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationId: 'string',
      code: 'number',
      diagnostics: { 'type': 'array', 'itemType': DescribePolarClawPluginsResponseBodyDiagnostics },
      message: 'string',
      plugins: { 'type': 'array', 'itemType': DescribePolarClawPluginsResponseBodyPlugins },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.diagnostics)) {
      $dara.Model.validateArray(this.diagnostics);
    }
    if(Array.isArray(this.plugins)) {
      $dara.Model.validateArray(this.plugins);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

