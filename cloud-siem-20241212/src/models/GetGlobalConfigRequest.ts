// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetGlobalConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the global configuration item. For example, observability_config indicates the observability configuration.
   * 
   * This parameter is required.
   * 
   * @example
   * observability_config
   */
  globalConfigName?: string;
  /**
   * @remarks
   * The language of the returned message. Set this parameter to zh for Chinese or en for English. Explicitly specify this parameter.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The region where the data management center of Cloud Threat Detection and Response (CTDR) is located. Set this parameter to cn-hangzhou for the Chinese mainland or ap-southeast-1 for regions outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The UID of the member accounts specified when the administrator switches to the member accounts perspective.
   * 
   * @example
   * 113091674488****
   */
  roleFor?: string;
  static names(): { [key: string]: string } {
    return {
      globalConfigName: 'GlobalConfigName',
      lang: 'Lang',
      regionId: 'RegionId',
      roleFor: 'RoleFor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      globalConfigName: 'string',
      lang: 'string',
      regionId: 'string',
      roleFor: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

