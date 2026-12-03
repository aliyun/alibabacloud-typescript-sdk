// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetHttpDDoSAttackRuleStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the rules to be managed. Separate multiple IDs with commas (,).
   * > You can call the [DescribeHttpDDoSAttackRules](~~DescribeHttpDDoSAttackRules~~) operation to obtain the rule IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * 87570
   */
  ruleIds?: string;
  /**
   * @remarks
   * The ID of the site. You can obtain the ID by calling the [ListSites](https://help.aliyun.com/document_detail/2850189.html) operation.
   * 
   * > The site must use the Enterprise Edition plan and pass the DDoS version check. Otherwise, the API returns the 403 SiteIdDDoSVersionCheckFailed error (DDoS version check failed for the site) or the 400 ErrSiteIdNoteEnterprise error (the site does not use the Enterprise Edition plan and cannot use this feature. Upgrade the site to the Enterprise Edition plan).
   * 
   * This parameter is required.
   * 
   * @example
   * 123456****
   */
  siteId?: number;
  /**
   * @remarks
   * The status of the rule. Valid values:
   * 
   * - **on**: Enabled.
   * - **off**: Disabled.
   * 
   * This parameter is required.
   * 
   * @example
   * on
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      ruleIds: 'RuleIds',
      siteId: 'SiteId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ruleIds: 'string',
      siteId: 'number',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

