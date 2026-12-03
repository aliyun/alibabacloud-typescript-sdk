// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyWebAreaBlockSwitchRequest extends $dara.Model {
  /**
   * @remarks
   * The status of the Location Blacklist feature (for domain names). This parameter is a string that is converted from a JSON struct. The JSON struct contains the following parameter:
   * 
   * - **RegionblockEnable**: An Integer value that is required. The status of the Location Blacklist feature (for domain names). Valid values:
   * 
   *   - **1**: enables the feature.
   * 
   *   - **0**: disables the feature.
   * 
   * This parameter is required.
   * 
   * @example
   * {"RegionblockEnable": 1}
   */
  config?: string;
  /**
   * @remarks
   * The domain name for which you want to set the Location Blacklist feature.
   * 
   * > You can call [DescribeDomains](https://help.aliyun.com/document_detail/91724.html) to query all domain names that are protected by Anti-DDoS Proxy.
   * 
   * This parameter is required.
   * 
   * @example
   * www.aliyundoc.com
   */
  domain?: string;
  /**
   * @remarks
   * The ID of the resource group to which the Anti-DDoS Proxy instance belongs in Resource Management.
   * 
   * If you do not set this parameter, the default resource group is used.
   * 
   * @example
   * rg-acfm2pz25js****
   */
  resourceGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'Config',
      domain: 'Domain',
      resourceGroupId: 'ResourceGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: 'string',
      domain: 'string',
      resourceGroupId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

