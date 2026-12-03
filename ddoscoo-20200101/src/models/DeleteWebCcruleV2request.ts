// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteWebCCRuleV2Request extends $dara.Model {
  /**
   * @remarks
   * The domain name of the website service. The domain name must have a forwarding rule configured for website services. You can call the [DescribeDomains](https://help.aliyun.com/document_detail/91724.html) operation to query all domain names.
   * 
   * This parameter is required.
   * 
   * @example
   * www.example.com
   */
  domain?: string;
  /**
   * @remarks
   * The source of the rules. Valid values:
   * - **manual**: Manually added. This is the default value.
   * - **clover**: Automatically generated. Specify this value to delete intelligent rules.
   * 
   * @example
   * manual
   */
  owner?: string;
  /**
   * @remarks
   * The names of the rules to delete.
   * 
   * @example
   * [\"trdsss\"]
   */
  ruleNames?: string;
  static names(): { [key: string]: string } {
    return {
      domain: 'Domain',
      owner: 'Owner',
      ruleNames: 'RuleNames',
    };
  }

  static types(): { [key: string]: any } {
    return {
      domain: 'string',
      owner: 'string',
      ruleNames: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

