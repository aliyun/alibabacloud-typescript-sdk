// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyLogAutoScalePolicyRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable automatic scaling for log storage capacity. Valid values:
   * 
   * - **true**: enables automatic scaling.
   * - **false**: disables automatic scaling.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  expandEnabled?: boolean;
  /**
   * @remarks
   * The maximum log storage capacity for automatic scaling. Unit: TB. Valid values: 0.1 to 500. The value can be rounded to one decimal place. This parameter is required when **ExpandEnabled** is set to **true**.
   * 
   * > Automatic scaling stops when the capacity of the Logstore reaches or exceeds the specified upper limit.
   * 
   * @example
   * 30
   */
  expandMaxCapacityTB?: number;
  /**
   * @remarks
   * The log storage capacity increment for each scaling event. Unit: TB. Valid values: 0.1 to 10. The value can be rounded to one decimal place. This parameter is required when **ExpandEnabled** is set to **true**.
   * 
   * @example
   * 0.1
   */
  expandStepTB?: number;
  /**
   * @remarks
   * The log usage threshold that triggers automatic scaling. Unit: percentage. Valid values: 50 to 95. This parameter is required when **ExpandEnabled** is set to **true**.
   * 
   * @example
   * 70
   */
  expandThresholdPercent?: number;
  /**
   * @remarks
   * Instance ID of the WAF instance.
   * 
   * > You can call the [DescribeInstance](https://help.aliyun.com/document_detail/433756.html) operation to query instance ID of the WAF instance.
   * 
   * This parameter is required.
   * 
   * @example
   * waf_v3prepaid_public_cn-***
   */
  instanceId?: string;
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
   * rg-dyrdyz****
   */
  resourceManagerResourceGroupId?: string;
  static names(): { [key: string]: string } {
    return {
      expandEnabled: 'ExpandEnabled',
      expandMaxCapacityTB: 'ExpandMaxCapacityTB',
      expandStepTB: 'ExpandStepTB',
      expandThresholdPercent: 'ExpandThresholdPercent',
      instanceId: 'InstanceId',
      regionId: 'RegionId',
      resourceManagerResourceGroupId: 'ResourceManagerResourceGroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expandEnabled: 'boolean',
      expandMaxCapacityTB: 'number',
      expandStepTB: 'number',
      expandThresholdPercent: 'number',
      instanceId: 'string',
      regionId: 'string',
      resourceManagerResourceGroupId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

