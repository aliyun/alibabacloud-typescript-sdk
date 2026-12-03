// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfigDomainSecurityProfileRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is not used.
   * 
   * @example
   * default
   */
  cluster?: string;
  /**
   * @remarks
   * The configuration of the Anti-DDoS Global Mitigation Policy for website services. The structure is as follows:
   * - **global_rule_mode**: the protection level of the global mitigation policy. Data type: String. This parameter is optional. Valid values:
   *     - **weak**: Loose
   *     - **default**: Normal
   *     - **hard**: Strict
   * - **global_rule_enable**: the enabling status of the global mitigation policy. Data type: Integer. This parameter is optional. Valid values:
   *     - **0**: disabled
   *     - **1**: enabled
   * 
   * The configuration of the custom mitigation policies and blacklist/whitelist protection policies for website services. The structure is as follows:
   * - **bwlist_enable**: the enabling status of the blacklist/whitelist for custom mitigation policies. Data type: Integer. This parameter is optional. Valid values:
   *     - **0**: disabled
   *     - **1**: enabled
   * 
   * This parameter is required.
   * 
   * @example
   * {"global_rule_mode":"hard"}
   */
  config?: string;
  /**
   * @remarks
   * The domain name of the website service.
   * > The domain name must be configured with a traffic forwarding rule for website services. You can call [DescribeDomains](https://help.aliyun.com/document_detail/91724.html) to query all domain names.
   * 
   * This parameter is required.
   * 
   * @example
   * example.aliyundoc.com
   */
  domain?: string;
  static names(): { [key: string]: string } {
    return {
      cluster: 'Cluster',
      config: 'Config',
      domain: 'Domain',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cluster: 'string',
      config: 'string',
      domain: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

