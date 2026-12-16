// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyMajorProtectionBlackIpRequest extends $dara.Model {
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Protection for major events
   */
  description?: string;
  /**
   * @remarks
   * The expiration timestamp of the rule. Unit: seconds.
   * > A value of **0** indicates that the rule permanently takes effect.
   * 
   * This parameter is required.
   * 
   * @example
   * 1662603328
   */
  expiredTime?: number;
  /**
   * @remarks
   * The ID of the WAF instance.
   * 
   * > You can call the [DescribeInstance](https://help.aliyun.com/document_detail/433756.html) operation to query the ID of the WAF instance.
   * 
   * This parameter is required.
   * 
   * @example
   * waf_cdnsdf3****
   */
  instanceId?: string;
  /**
   * @remarks
   * The IP addresses to be added to the IP blacklist. You can specify custom IP addresses or CIDR blocks. Both IPv4 and IPv6 addresses are supported. Separate multiple IP addresses with commas (,).
   * For more information, see [Critical event protection](https://help.aliyun.com/document_detail/425591.html).
   * 
   * This parameter is required.
   * 
   * @example
   * 12.XX.XX.2,3.XX.XX.3/24
   */
  ipList?: string;
  /**
   * @remarks
   * The region where the WAF instance resides. Valid values:
   * 
   * - **cn-hangzhou**: the Chinese mainland.
   * 
   * - **ap-southeast-1**: outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the Alibaba Cloud resource group.
   * 
   * @example
   * rg-acfm***q
   */
  resourceManagerResourceGroupId?: string;
  /**
   * @remarks
   * The ID of the IP blacklist rule for critical event protection. Before you obtain the rule ID, you must enable the critical event protection feature. Then, call the [DescribeDefenseTemplates](https://help.aliyun.com/document_detail/2712643.html) operation and set DefenseScene to major_protection to obtain the template ID. After that, call the [DescribeDefenseRules](https://help.aliyun.com/document_detail/461426.html) operation to obtain the ID of the IP blacklist rule under the template.
   * 
   * This parameter is required.
   * 
   * @example
   * 20012033
   */
  ruleId?: number;
  /**
   * @remarks
   * The ID of the protection template for critical event protection. Before you obtain the template ID, you must enable the critical event protection feature. Then, call the [DescribeDefenseTemplates](https://help.aliyun.com/document_detail/2712643.html) operation and set DefenseScene to major_protection to obtain the template ID.
   * 
   * > You can create this type of template only after you purchase critical event protection as an upgrade.
   * >
   * > For more information about how to enable critical event protection and create a protection rule template for critical event protection, see [Critical event protection](https://help.aliyun.com/document_detail/425591.html).
   * 
   * This parameter is required.
   * 
   * @example
   * 5132
   */
  templateId?: number;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      expiredTime: 'ExpiredTime',
      instanceId: 'InstanceId',
      ipList: 'IpList',
      regionId: 'RegionId',
      resourceManagerResourceGroupId: 'ResourceManagerResourceGroupId',
      ruleId: 'RuleId',
      templateId: 'TemplateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      expiredTime: 'number',
      instanceId: 'string',
      ipList: 'string',
      regionId: 'string',
      resourceManagerResourceGroupId: 'string',
      ruleId: 'number',
      templateId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

