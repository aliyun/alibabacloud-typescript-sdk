// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateGlobalConfigRequest extends $dara.Model {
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
   * The configuration value corresponding to the configuration item. When you update observability_config, pass a complete JSON object string that includes the global switch observabilityEnabled, the health observability switch healthObservabilityEnabled, the metering observability switch meteringObservabilityEnabled, the retention period observabilityTtl, and the storage region observabilityRegionId. The retention period must be at least 7 days. You can use observabilityLang to specify the data language.
   * 
   * @example
   * {"observabilityEnabled":true,"healthObservabilityEnabled":true,"meteringObservabilityEnabled":false,"observabilityTtl":30,"observabilityLang":"zh","observabilityRegionId":"cn-hangzhou"}
   */
  globalConfigValue?: string;
  /**
   * @remarks
   * The language of the returned messages. Set the value to zh for Chinese or en for English. Explicitly specifying this parameter is recommended.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The region where the data management center of Cloud Threat Detection and Response is located. Set the value to cn-hangzhou for the Chinese mainland or ap-southeast-1 for regions outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The UID of the member accounts specified when the administrator switches to the member accounts view.
   * 
   * @example
   * 113091674488****
   */
  roleFor?: string;
  static names(): { [key: string]: string } {
    return {
      globalConfigName: 'GlobalConfigName',
      globalConfigValue: 'GlobalConfigValue',
      lang: 'Lang',
      regionId: 'RegionId',
      roleFor: 'RoleFor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      globalConfigName: 'string',
      globalConfigValue: 'string',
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

