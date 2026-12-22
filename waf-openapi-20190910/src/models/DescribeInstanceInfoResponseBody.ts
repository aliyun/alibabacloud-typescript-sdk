// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeInstanceInfoResponseBodyInstanceInfo extends $dara.Model {
  /**
   * @remarks
   * The expiration time of the WAF instance. The value is a UNIX timestamp. Unit: seconds.
   * 
   * > This parameter is not returned when **PayType** is set to **0**, which indicates that no WAF instance is activated.
   * 
   * @example
   * 1512921600
   */
  endDate?: number;
  /**
   * @remarks
   * Indicates whether the WAF instance has an overdue payment. Valid values:
   * 
   * - **0**: The instance has an overdue payment.
   * - **1**: The instance does not have an overdue payment.
   * 
   * > This parameter is not returned when **PayType** is set to **0**, which indicates that no WAF instance is activated.
   * 
   * @example
   * 1
   */
  inDebt?: number;
  /**
   * @remarks
   * The ID of the WAF instance.
   * 
   * > This parameter is not returned when **PayType** is set to **0**, which indicates that no WAF instance is activated.
   * 
   * @example
   * waf-cn-tl32ast****
   */
  instanceId?: string;
  /**
   * @remarks
   * The activation status of the WAF instance. Valid values:
   * 
   * - **0**: No WAF instance is activated within the current Alibaba Cloud account.
   * - **1**: A WAF subscription instance is active within the current Alibaba Cloud account.
   * <props="china">- **2**: A WAF instance that uses the pay-as-you-go billing method is active within the current Alibaba Cloud account.
   * 
   * @example
   * 1
   */
  payType?: number;
  /**
   * @remarks
   * The region of the WAF instance. Valid values:
   * 
   * - **cn**: the Chinese mainland.
   * - **cn-hongkong**: outside the Chinese mainland.
   * 
   * > This parameter is not returned when **PayType** is set to **0**, which indicates that no WAF instance is activated.
   * 
   * @example
   * cn
   */
  region?: string;
  /**
   * @remarks
   * The available days of the trial WAF instance.
   * 
   * > This parameter is returned only when **Trial** is set to **1**, which indicates that a trial WAF instance is active.
   * 
   * @example
   * 1
   */
  remainDay?: number;
  /**
   * @remarks
   * Indicates whether the WAF instance has expired. Valid values:
   * - **0**: The instance has expired.
   * - **1**: The instance has not expired.
   * 
   * > This parameter is not returned when **PayType** is set to **0**, which indicates that no WAF instance is activated.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * <props="china">The billing method of the WAF instance. Valid values:
   * <props="china">- **Subscription**: subscription.
   * <props="china">- **PayAsYouGo**: pay-as-you-go billing method.
   * 
   * <props="intl">The billing method of the WAF instance. The value is fixed to **Subscription**, which indicates the subscription billing method.
   * 
   * > This parameter is not returned when **PayType** is set to **0**, which indicates that no WAF instance is activated.
   * 
   * @example
   * Subscription
   */
  subscriptionType?: string;
  /**
   * @remarks
   * Indicates whether a trial WAF instance is activated within the current Alibaba Cloud account. Valid values:
   * 
   * - **0**: No.
   * - **1**: Yes.
   * 
   * > This parameter is returned only when a trial WAF instance is activated within the current Alibaba Cloud account.
   * 
   * @example
   * 1
   */
  trial?: number;
  /**
   * @remarks
   * The edition of the WAF instance. Valid values:
   * 
   * <props="china">- **version_3**: Premium Edition in the Chinese mainland.
   * <props="china">- **version_4**: Business Edition in the Chinese mainland.
   * <props="china">- **version_5**: Ultimate Edition in the Chinese mainland.
   * <props="china">- **version_exclusive_cluster**: Virtual Exclusive Cluster Edition in the Chinese mainland.
   * <props="china">- **version_hybrid_cloud_standard**: Hybrid Cloud WAF in the Chinese mainland.
   * <props="china">- **version_pro_asia**: Premium Edition outside the Chinese mainland.
   * <props="china">- **version_business_asia**: Business Edition outside the Chinese mainland.
   * <props="china">- **version_enterprise_asia**: Ultimate Edition outside the Chinese mainland.
   * <props="china">- **version_exclusive_cluster_asia**: Virtual Exclusive Cluster Edition outside the Chinese mainland.
   * <props="china">- **version_hybrid_cloud_standard_asia**: Hybrid Cloud WAF outside the Chinese mainland.
   * <props="china">- **version_elastic_bill**: pay-as-you-go billing method edition.
   * <props="china">- **version_elastic_bill_new**: pay-as-you-go billing method 2.0 edition.
   * 
   * <props="china">If the returned value of the version parameter is not in the preceding list, confirm that you are using an Alibaba Cloud account on the Alibaba Cloud China site. 
   * 
   * <props="intl">- **version_pro_china**: Premium Edition in the Chinese mainland.
   * <props="intl">- **version_business_china**: Business Edition in the Chinese mainland.
   * <props="intl">- **version_enterprise_china**: Ultimate Edition in the Chinese mainland.
   * <props="intl">- **version_exclusive_china**: Virtual Exclusive Cluster Edition in the Chinese mainland.
   * <props="intl">- **version_hybrid_cloud_standard_china**: Hybrid Cloud WAF in the Chinese mainland.
   * <props="intl">- **version_pro**: Premium Edition outside the Chinese mainland.
   * <props="intl">- **version_business**: Business Edition outside the Chinese mainland.
   * <props="intl">- **version_enterprise**: Ultimate Edition outside the Chinese mainland.
   * <props="intl">- **version_exclusive**: Virtual Exclusive Cluster Edition outside the Chinese mainland.
   * <props="intl">- **version_hybrid_cloud_standard**: Hybrid Cloud WAF outside the Chinese mainland.
   * 
   * <props="intl">If the returned value of the version parameter is not in the preceding list, confirm that you are using an Alibaba Cloud account on the Alibaba Cloud International site.
   * 
   * > This parameter is not returned when **PayType** is set to **0**, which indicates that no WAF instance is activated.
   * 
   * @example
   * version_3
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      endDate: 'EndDate',
      inDebt: 'InDebt',
      instanceId: 'InstanceId',
      payType: 'PayType',
      region: 'Region',
      remainDay: 'RemainDay',
      status: 'Status',
      subscriptionType: 'SubscriptionType',
      trial: 'Trial',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endDate: 'number',
      inDebt: 'number',
      instanceId: 'string',
      payType: 'number',
      region: 'string',
      remainDay: 'number',
      status: 'number',
      subscriptionType: 'string',
      trial: 'number',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeInstanceInfoResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the WAF instance.
   */
  instanceInfo?: DescribeInstanceInfoResponseBodyInstanceInfo;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * D7861F61-5B61-46CE-A47C-6B19160D5EB0
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceInfo: 'InstanceInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceInfo: DescribeInstanceInfoResponseBodyInstanceInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(this.instanceInfo && typeof (this.instanceInfo as any).validate === 'function') {
      (this.instanceInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

