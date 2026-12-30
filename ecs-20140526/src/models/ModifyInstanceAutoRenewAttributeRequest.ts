// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyInstanceAutoRenewAttributeRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether auto-renewal is enabled before the instance expires. Valid values:
   * 
   * - true: yes.
   * - false: no.
   * 
   * Default value: false.
   * 
   * @example
   * true
   */
  autoRenew?: boolean;
  /**
   * @remarks
   * Specifies whether to only precheck the request. Valid values:
   * 
   * - true: A precheck request is sent, and the auto-renewal attributes are not modified. If the check succeeds, the DryRunOperation error code is returned.
   * - false: A normal request is sent, and the auto-renewal attributes are modified if the check succeeds.
   * 
   * Default value: false.
   * 
   * @example
   * False
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The auto-renewal duration of the instance.
   * 
   * <props="china">
   * - When PeriodUnit is set to Year, valid values of Duration are: {"1", "2", "3", "4", "5"}.
   * - When PeriodUnit is set to Month, valid values of Duration are: {"1", "2", "3", "6", "12", "24", "36", "48", "60"}.
   * - When PeriodUnit is set to Week, valid values of Duration are: {"1", "2", "3", "4"}.
   * 
   * 
   * 
   * <props="intl">
   * - When PeriodUnit is set to Year, valid values of Duration are: {"1", "2", "3", "4", "5"}.
   * - When PeriodUnit is set to Month, valid values of Duration are: {"1", "2", "3", "6", "12", "24", "36", "48", "60"}.
   * 
   * 
   * 
   * <props="partner">
   * - When PeriodUnit is set to Year, valid values of Duration are: {"1", "2", "3", "4", "5"}.
   * - When PeriodUnit is set to Month, valid values of Duration are: {"1", "2", "3", "6", "12", "24", "36", "48", "60"}.
   * 
   * @example
   * 1
   */
  duration?: number;
  /**
   * @remarks
   * The instance ID. You can specify up to 100 subscription instance IDs at a time. Separate multiple instance IDs with commas (,).
   * 
   * This parameter is required.
   * 
   * @example
   * i-bp67acfmxazb4ph****,i-bp67acfmxazb4pi****
   */
  instanceId?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The unit of the renewal duration, which is the unit of the Duration parameter. Valid values:
   * 
   * <props="china">
   * - Week
   * - Month (default)
   * - Year
   * 
   * 
   * 
   * <props="intl">
   * - Month (default)
   * - Year
   * 
   * 
   * 
   * <props="partner">
   * - Month (default)
   * - Year
   * 
   * @example
   * Month
   */
  periodUnit?: string;
  /**
   * @remarks
   * The region ID of the instance. You can call [DescribeRegions](https://help.aliyun.com/document_detail/25609.html) to query the most recent region list.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The auto-renewal status of the instance. Valid values:
   * 
   * - AutoRenewal: The instance is automatically renewed.
   * 
   * - Normal: Auto-renewal is disabled for the instance.
   * 
   * - NotRenewal: The instance is not renewed. After you set this parameter to NotRenewal, the system no longer sends expiration reminders, but sends a non-renewal reminder only on the third day before expiration. You can change the status of an ECS instance that is not renewed to Normal, and then manually renew the instance or enable auto-renewal for the instance.
   * 
   * > The RenewalStatus parameter takes precedence over the AutoRenew parameter. If you do not specify the RenewalStatus parameter, the AutoRenew parameter is used by default.
   * 
   * @example
   * AutoRenewal
   */
  renewalStatus?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      autoRenew: 'AutoRenew',
      dryRun: 'DryRun',
      duration: 'Duration',
      instanceId: 'InstanceId',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      periodUnit: 'PeriodUnit',
      regionId: 'RegionId',
      renewalStatus: 'RenewalStatus',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoRenew: 'boolean',
      dryRun: 'boolean',
      duration: 'number',
      instanceId: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      periodUnit: 'string',
      regionId: 'string',
      renewalStatus: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

