// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The categorization of the configuration item. Valid values:
   * - CommonResourceConfig: general resource configuration
   * - DLCAutoRecycle: automatic DLC revoke
   * - DLCPriorityConfig: DLC priority settings
   * - DSWPriorityConfig: DSW priority settings
   * - QuotaMaximumDuration: maximum runtime of DLC nodes for a quota
   * - CommonTagConfig: label settings
   * This parameter is required. If you do not specify this parameter, the API returns error code 100100001 (system error).
   * 
   * @example
   * CommonResourceConfig
   */
  categoryName?: string;
  /**
   * @remarks
   * The key of the configuration item. Valid values:
   * - tempStoragePath: temporary storage path, which can be used only when CategoryName is set to CommonResourceConfig
   * - isAutoRecycle: automatic revoke configuration, which can be used only when CategoryName is set to DLCAutoRecycle
   * - priorityConfig: priority configuration, which can be used only when CategoryName is set to DLCPriorityConfig or DSWPriorityConfig
   * - quotaMaximumDuration: maximum runtime of DLC nodes for a quota, which can be used only when CategoryName is set to QuotaMaximumDuration
   * - predefinedTags: preset labels for the workspace, which must be added to created resources
   * This parameter is required. If you do not specify this parameter, the API returns error code 100100001 (system error).
   * 
   * @example
   * tempStoragePath
   */
  configKey?: string;
  /**
   * @remarks
   * The value of the configuration item.
   * 
   * @example
   * oss://***
   */
  verbose?: string;
  static names(): { [key: string]: string } {
    return {
      categoryName: 'CategoryName',
      configKey: 'ConfigKey',
      verbose: 'Verbose',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryName: 'string',
      configKey: 'string',
      verbose: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

