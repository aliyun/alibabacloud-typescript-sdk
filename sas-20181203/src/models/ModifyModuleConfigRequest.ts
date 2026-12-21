// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyModuleConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The configuration item name. This is a legacy parameter of Server Guard. The current implementation does not distinguish configuration items by this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * timescan
   */
  configName?: string;
  /**
   * @remarks
   * The module name. This is a legacy parameter of Server Guard. The current implementation does not distinguish modules by this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * alihids
   */
  moduleName?: string;
  /**
   * @remarks
   * The source IP address of the request. You do not need to specify this parameter. The system automatically obtains the value.
   * 
   * @example
   * 1.2.XXX.XXX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The list of server UUIDs for which you want to enable the configuration. The value is a string in the JSON array format. The scheduled Webshell scan switch is enabled for the assets in the list and disabled for the remaining assets under the account. If the format is invalid, the list_102 (server list error) error code is returned.
   * 
   * @example
   * ["a47e3713-ed22-4015-93a3-d88ebe6****"]
   */
  uuidList?: string;
  static names(): { [key: string]: string } {
    return {
      configName: 'ConfigName',
      moduleName: 'ModuleName',
      sourceIp: 'SourceIp',
      uuidList: 'UuidList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configName: 'string',
      moduleName: 'string',
      sourceIp: 'string',
      uuidList: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

