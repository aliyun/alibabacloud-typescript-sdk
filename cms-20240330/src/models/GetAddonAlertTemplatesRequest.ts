// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAddonAlertTemplatesRequest extends $dara.Model {
  /**
   * @remarks
   * The add-on version.
   * 
   * @example
   * 1.2.29
   */
  addonVersion?: string;
  /**
   * @remarks
   * The language. Valid values: zh, en. Default value: zh.
   * 
   * @example
   * zh
   */
  aliyunLang?: string;
  /**
   * @remarks
   * The environment.
   * 
   * @example
   * Cloud
   */
  environmentType?: string;
  static names(): { [key: string]: string } {
    return {
      addonVersion: 'addonVersion',
      aliyunLang: 'aliyunLang',
      environmentType: 'environmentType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addonVersion: 'string',
      aliyunLang: 'string',
      environmentType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

