// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RestoreInstanceRequestTags extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * dukang-chengdu-sgueg
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * {\"reasons\": [], \"patterns\": [], \"aggregates\": [], \"event_statistic\": {\"statistic\": {}}}
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'key',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RestoreInstanceRequestVSwitches extends $dara.Model {
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * @example
   * vsw-bp19mlh98tm9teyyd****
   */
  vswId?: string;
  /**
   * @remarks
   * The zone ID of the vSwitch.
   * 
   * @example
   * cn-hangzhou-i
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      vswId: 'VswId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      vswId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RestoreInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster administrator password.
   * 
   * @example
   * password_example
   */
  adminPassword?: string;
  /**
   * @remarks
   * Specifies whether to enable auto-renewal. This parameter is valid only when PayType is set to PrePaid. Default value: false.
   * 
   * @example
   * true
   */
  autoRenew?: boolean;
  /**
   * @remarks
   * The backup task ID.
   * 
   * @example
   * bk-adskj23hd9s
   */
  backupTaskId?: string;
  /**
   * @remarks
   * The subscription duration. This parameter is valid only when PayType is set to PrePaid.
   * 
   * @example
   * 1
   */
  duration?: number;
  /**
   * @remarks
   * The instance name.
   * 
   * @example
   * c1
   */
  instanceName?: string;
  /**
   * @remarks
   * The billing method. Valid values:
   * - prePaid: subscription.
   * - postPaid: pay-as-you-go.
   * 
   * @example
   * prePaid
   */
  payType?: string;
  /**
   * @remarks
   * The unit of the billing cycle. This parameter is valid only when PayType is set to PrePaid. Valid values:
   * - Month: month.
   * - Year: year.
   * 
   * @example
   * Month
   */
  pricingCycle?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * rg-aekzllkih7jqxxx
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The tag struct.
   */
  tags?: RestoreInstanceRequestTags[];
  /**
   * @remarks
   * The vSwitch and zone information.
   */
  vSwitches?: RestoreInstanceRequestVSwitches[];
  /**
   * @remarks
   * vpc ID
   * 
   * @example
   * vpc-bp1fll2mci6d7pw8m****
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      adminPassword: 'AdminPassword',
      autoRenew: 'AutoRenew',
      backupTaskId: 'BackupTaskId',
      duration: 'Duration',
      instanceName: 'InstanceName',
      payType: 'PayType',
      pricingCycle: 'PricingCycle',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      tags: 'Tags',
      vSwitches: 'VSwitches',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adminPassword: 'string',
      autoRenew: 'boolean',
      backupTaskId: 'string',
      duration: 'number',
      instanceName: 'string',
      payType: 'string',
      pricingCycle: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      tags: { 'type': 'array', 'itemType': RestoreInstanceRequestTags },
      vSwitches: { 'type': 'array', 'itemType': RestoreInstanceRequestVSwitches },
      vpcId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    if(Array.isArray(this.vSwitches)) {
      $dara.Model.validateArray(this.vSwitches);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

