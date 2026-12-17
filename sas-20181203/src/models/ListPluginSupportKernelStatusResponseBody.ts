// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPluginSupportKernelStatusResponseBodyList extends $dara.Model {
  /**
   * @remarks
   * The name of the plugin type. Valid values:
   * 
   * - **alihips**: Executes the virus and trojan protection feature.
   * - **alisecguard**: Executes the attack prevention feature.
   * - **alinet**: Protects servers against network-side attacks.
   * - **aliwebguard**: Executes the file tamper-proofing feature.
   * 
   * @example
   * alihips
   */
  pluginName?: string;
  /**
   * @remarks
   * Indicates whether the plugin is supported. Valid values:
   * 
   * - **true**: Supported.
   * - **false**: Not supported.
   * 
   * @example
   * true
   */
  support?: boolean;
  static names(): { [key: string]: string } {
    return {
      pluginName: 'PluginName',
      support: 'Support',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pluginName: 'string',
      support: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListPluginSupportKernelStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of information about the kernels supported by the plugin.
   */
  list?: ListPluginSupportKernelStatusResponseBodyList[];
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * F8B6F758-BCD4-597A-8A2C-DA5A552C****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      list: 'List',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      list: { 'type': 'array', 'itemType': ListPluginSupportKernelStatusResponseBodyList },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.list)) {
      $dara.Model.validateArray(this.list);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

