// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyModuleConfigRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  configName?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  moduleName?: string;
  sourceIp?: string;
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

