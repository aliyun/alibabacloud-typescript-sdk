// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAttackSurfaceConfigResponseBodyAttackSurfaceConfigPostPaidInstance extends $dara.Model {
  /**
   * @remarks
   * The time when the pay-as-you-go instance expires. The value is a UNIX timestamp in milliseconds. For pay-as-you-go instances, this is a distant future time.
   * 
   * @example
   * 4102329600000
   */
  closeTime?: number;
  /**
   * @remarks
   * The commodity code of the pay-as-you-go instance. Valid values:
   * - **sas_agenticAsmPostpaid_public_cn**: The commodity for the China site.
   * - **sas_agenticAsmPostpaid_public_intl**: The commodity for the international site.
   * 
   * @example
   * sas_agenticAsmPostpaid_public_cn
   */
  commodityCode?: string;
  /**
   * @remarks
   * Instance ID of the pay-as-you-go instance. Instance ID is prefixed with asm-postpaid-.
   * 
   * @example
   * asm-postpaid-abc
   */
  instanceId?: string;
  /**
   * @remarks
   * The time when the pay-as-you-go instance was activated. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1796054400000
   */
  openTime?: number;
  /**
   * @remarks
   * The instance status of the pay-as-you-go instance. Valid values:
   * - **0**: Released.
   * - **1**: Normal.
   * - **2**: Stopped (stopped due to overdue payment).
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The metering and billing switch for the pay-as-you-go instance. Valid values:
   * - **0**: Disabled.
   * - **1**: Enabled. Metering and billing are performed when the switch is enabled, and stopped when the switch is disabled.
   * 
   * @example
   * 1
   */
  totalSwitch?: number;
  static names(): { [key: string]: string } {
    return {
      closeTime: 'CloseTime',
      commodityCode: 'CommodityCode',
      instanceId: 'InstanceId',
      openTime: 'OpenTime',
      status: 'Status',
      totalSwitch: 'TotalSwitch',
    };
  }

  static types(): { [key: string]: any } {
    return {
      closeTime: 'number',
      commodityCode: 'string',
      instanceId: 'string',
      openTime: 'number',
      status: 'number',
      totalSwitch: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAttackSurfaceConfigResponseBodyAttackSurfaceConfigResourceDirectoryPurchaseInfo extends $dara.Model {
  /**
   * @remarks
   * The ID of the RD purchaser (delegated administrator) account that actually pays the bill.
   * 
   * @example
   * 1766185894104675
   */
  billingUid?: number;
  static names(): { [key: string]: string } {
    return {
      billingUid: 'BillingUid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      billingUid: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAttackSurfaceConfigResponseBodyAttackSurfaceConfig extends $dara.Model {
  /**
   * @remarks
   * The authorized quota for attack surface analysis, which indicates the number of assets that can be scanned.
   * 
   * @example
   * 100
   */
  authCount?: number;
  /**
   * @remarks
   * The billing type. If resource folder (RD) member accounts are billed by the purchaser (delegated administrator), the value is **RESOURCE_DIRECTORY**. In other scenarios, this parameter is empty.
   * 
   * @example
   * RESOURCE_DIRECTORY
   */
  billingType?: string;
  /**
   * @remarks
   * The time when the instance expires. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1827590400000
   */
  closeTime?: number;
  /**
   * @remarks
   * The commodity code of the subscription instance. Valid values:
   * - **sas_agenticasm_public_cn**: The commodity for the China site.
   * - **sas_agenticasm_public_intl**: The commodity for the international site.
   * 
   * @example
   * sas_agenticasm_public_cn
   */
  commodityCode?: string;
  /**
   * @remarks
   * The credit quota for attack surface analysis, which indicates the quota for the number of scans. The value is the authorized quota multiplied by 6,000.
   * 
   * @example
   * 600000
   */
  credits?: number;
  /**
   * @remarks
   * The instance ID of the upfront instance for attack surface analysis.
   * 
   * @example
   * asm-inst-001
   */
  instanceId?: string;
  /**
   * @remarks
   * Indicates whether the instance is a trial version. Valid values:
   * - **0**: No.
   * - **1**: Yes.
   * 
   * @example
   * 0
   */
  onTrial?: number;
  /**
   * @remarks
   * The time when the instance was activated. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1796054400000
   */
  openTime?: number;
  /**
   * @remarks
   * Indicates whether the user is a paid user. Valid values:
   * - **true**: Paid user.
   * - **false**: Trial user.
   */
  paidUser?: boolean;
  /**
   * @remarks
   * The information about the pay-as-you-go instance for attack surface analysis. This parameter is returned when a pay-as-you-go instance exists and is mutually exclusive with the subscription instance.
   */
  postPaidInstance?: GetAttackSurfaceConfigResponseBodyAttackSurfaceConfigPostPaidInstance;
  /**
   * @remarks
   * The resource folder (RD) billing information. This parameter is returned only when resource folder (RD) member accounts are billed by the purchaser (delegated administrator). In other scenarios, this parameter is empty.
   */
  resourceDirectoryPurchaseInfo?: GetAttackSurfaceConfigResponseBodyAttackSurfaceConfigResourceDirectoryPurchaseInfo;
  /**
   * @remarks
   * The instance status of the upfront instance. Valid values:
   * - **0**: Released.
   * - **1**: Normal.
   * - **2**: Stopped (stopped due to overdue payment).
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The master switch for elastic metering of the upfront instance. Valid values:
   * - **0**: shutdown.
   * - **1**: Enabled. Elastic metering is performed when the switch is enabled and the instance status is normal.
   * 
   * @example
   * 1
   */
  totalSwitch?: number;
  /**
   * @remarks
   * The version number of the instance.
   * 
   * @example
   * 1
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      authCount: 'AuthCount',
      billingType: 'BillingType',
      closeTime: 'CloseTime',
      commodityCode: 'CommodityCode',
      credits: 'Credits',
      instanceId: 'InstanceId',
      onTrial: 'OnTrial',
      openTime: 'OpenTime',
      paidUser: 'PaidUser',
      postPaidInstance: 'PostPaidInstance',
      resourceDirectoryPurchaseInfo: 'ResourceDirectoryPurchaseInfo',
      status: 'Status',
      totalSwitch: 'TotalSwitch',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authCount: 'number',
      billingType: 'string',
      closeTime: 'number',
      commodityCode: 'string',
      credits: 'number',
      instanceId: 'string',
      onTrial: 'number',
      openTime: 'number',
      paidUser: 'boolean',
      postPaidInstance: GetAttackSurfaceConfigResponseBodyAttackSurfaceConfigPostPaidInstance,
      resourceDirectoryPurchaseInfo: GetAttackSurfaceConfigResponseBodyAttackSurfaceConfigResourceDirectoryPurchaseInfo,
      status: 'number',
      totalSwitch: 'number',
      version: 'number',
    };
  }

  validate() {
    if(this.postPaidInstance && typeof (this.postPaidInstance as any).validate === 'function') {
      (this.postPaidInstance as any).validate();
    }
    if(this.resourceDirectoryPurchaseInfo && typeof (this.resourceDirectoryPurchaseInfo as any).validate === 'function') {
      (this.resourceDirectoryPurchaseInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAttackSurfaceConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The attack surface analysis billing configuration. This parameter is empty if the attack surface analysis service is not activated. In a Resource Directory (RD) billing scenario, billing fields such as the instance, quota, and switch belong to the purchaser account that pays the bill.
   */
  attackSurfaceConfig?: GetAttackSurfaceConfigResponseBodyAttackSurfaceConfig;
  /**
   * @remarks
   * The ID of the request, which is a unique identifier generated by Alibaba Cloud for the request. You can use the ID to troubleshoot and locate issues.
   * 
   * @example
   * 3B3F3A90-46A5-4023-A2D8-D68B14262F96
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      attackSurfaceConfig: 'AttackSurfaceConfig',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attackSurfaceConfig: GetAttackSurfaceConfigResponseBodyAttackSurfaceConfig,
      requestId: 'string',
    };
  }

  validate() {
    if(this.attackSurfaceConfig && typeof (this.attackSurfaceConfig as any).validate === 'function') {
      (this.attackSurfaceConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

