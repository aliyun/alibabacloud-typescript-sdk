// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class Configuration extends $dara.Model {
  /**
   * @remarks
   * The configuration file name.
   * 
   * @example
   * common.conf
   */
  configFileName?: string;
  /**
   * @remarks
   * The configuration item name.
   * 
   * @example
   * hive.metastore.type
   */
  configItemKey?: string;
  /**
   * @remarks
   * The configuration item value.
   * 
   * @example
   * USER_RDS
   */
  configItemValue?: string;
  static names(): { [key: string]: string } {
    return {
      configFileName: 'configFileName',
      configItemKey: 'configItemKey',
      configItemValue: 'configItemValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configFileName: 'string',
      configItemKey: 'string',
      configItemValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

