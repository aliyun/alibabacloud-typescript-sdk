// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfigEffectActions extends $dara.Model {
  /**
   * @remarks
   * The configuration effective action.
   * 
   * @example
   * restart
   */
  configEffectAction?: string;
  /**
   * @remarks
   * The effective configuration files.
   * 
   * @example
   * ["hdfs-site.xml"]
   */
  configFiles?: string[];
  static names(): { [key: string]: string } {
    return {
      configEffectAction: 'ConfigEffectAction',
      configFiles: 'ConfigFiles',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configEffectAction: 'string',
      configFiles: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.configFiles)) {
      $dara.Model.validateArray(this.configFiles);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

