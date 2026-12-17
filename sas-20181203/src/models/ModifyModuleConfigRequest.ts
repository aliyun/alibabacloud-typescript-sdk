// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyModuleConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the configuration item. This is a legacy Server Guard parameter. The current implementation does not differentiate configuration items by this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * timescan
   */
  configName?: string;
  /**
   * @remarks
   * The name of the module. This is a legacy Server Guard parameter. The current implementation does not differentiate modules by this parameter.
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
   * The list of server UUIDs for which you want to enable the configuration. The value is a string in JSON array format. The scheduled webshell scan feature is enabled for the assets in the list and disabled for all other assets within the account. If the format is invalid, the list_102 (Invalid server list) error is returned.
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

