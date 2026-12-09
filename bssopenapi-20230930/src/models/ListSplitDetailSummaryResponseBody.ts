// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSplitDetailSummaryResponseBodyData extends $dara.Model {
  /**
   * @example
   * 0
   */
  amountAfterDiscount?: string;
  /**
   * @example
   * 0
   */
  amountAfterSubscriptionDeduction?: string;
  /**
   * @example
   * 2025-08-06
   */
  billingDate?: string;
  /**
   * @example
   * instance_type
   */
  billingItemCode?: string;
  /**
   * @example
   * 实例规格
   */
  billingItemName?: string;
  /**
   * @example
   * 2025-08
   */
  billingMonth?: string;
  /**
   * @example
   * 1
   */
  chargeDuration?: string;
  /**
   * @example
   * 小时
   */
  chargeDurationUnit?: string;
  /**
   * @example
   * ecs
   */
  commodityCode?: string;
  /**
   * @example
   * 云服务器ECS-按量付费
   */
  commodityName?: string;
  /**
   * @example
   * 后付费
   */
  consumeType?: string;
  /**
   * @example
   * {"业务线":"零售"}
   */
  costCategories?: string;
  /**
   * @example
   * 研发部
   */
  costCenter?: string;
  /**
   * @example
   * 0
   */
  couponDeductionAmount?: string;
  /**
   * @example
   * CNY
   */
  currency?: string;
  /**
   * @example
   * 0
   */
  discountAmount?: string;
  /**
   * @example
   * 5
   */
  grossAmount?: string;
  /**
   * @example
   * i-example001
   */
  instanceId?: string;
  /**
   * @example
   * ecs.g6.xlarge
   */
  instanceSpec?: string;
  /**
   * @example
   * 203.0.113.10
   */
  internetIp?: string;
  /**
   * @example
   * 10.0.0.10
   */
  intranetIp?: string;
  /**
   * @example
   * example-line-001
   */
  lineItemId?: string;
  /**
   * @example
   * 云资源按量费用
   */
  lineItemType?: string;
  /**
   * @example
   * 1
   */
  listPrice?: string;
  /**
   * @example
   * 元/台/小时
   */
  listPriceUnit?: string;
  /**
   * @example
   * 0
   */
  payableAmount?: string;
  /**
   * @example
   * ecs
   */
  productCode?: string;
  /**
   * @example
   * 云服务器 ECS
   */
  productName?: string;
  /**
   * @example
   * 4 vCPU 16 GiB
   */
  purchaseConfiguration?: string;
  /**
   * @example
   * 华东2（上海）
   */
  region?: string;
  /**
   * @example
   * cn-shanghai
   */
  regionCode?: string;
  /**
   * @example
   * 生产环境
   */
  resourceGroup?: string;
  /**
   * @example
   * i-example001
   */
  resourceId?: string;
  /**
   * @example
   * web-prod-01
   */
  resourceName?: string;
  /**
   * @example
   * owner@example.com
   */
  resourceOwnerAccount?: string;
  /**
   * @example
   * 1000000000000002
   */
  resourceOwnerAccountId?: string;
  /**
   * @example
   * purchase@example.com
   */
  resourcePurchaseAccount?: string;
  /**
   * @example
   * 1000000000000001
   */
  resourcePurchaseAccountId?: string;
  /**
   * @example
   * {"department":"研发"}
   */
  resourceTag?: string;
  /**
   * @example
   * 阿里云计算有限公司
   */
  serviceEntity?: string;
  /**
   * @example
   * example-bucket
   */
  splitItemId?: string;
  /**
   * @example
   * example-bucket
   */
  splitItemName?: string;
  /**
   * @example
   * 2
   */
  subscriptionDeductAmount?: string;
  /**
   * @example
   * 5
   */
  subscriptionDeductGrossAmount?: string;
  /**
   * @example
   * 5
   */
  usage?: string;
  /**
   * @example
   * 台
   */
  usageUnit?: string;
  /**
   * @example
   * 上海可用区 B
   */
  zone?: string;
  static names(): { [key: string]: string } {
    return {
      amountAfterDiscount: 'AmountAfterDiscount',
      amountAfterSubscriptionDeduction: 'AmountAfterSubscriptionDeduction',
      billingDate: 'BillingDate',
      billingItemCode: 'BillingItemCode',
      billingItemName: 'BillingItemName',
      billingMonth: 'BillingMonth',
      chargeDuration: 'ChargeDuration',
      chargeDurationUnit: 'ChargeDurationUnit',
      commodityCode: 'CommodityCode',
      commodityName: 'CommodityName',
      consumeType: 'ConsumeType',
      costCategories: 'CostCategories',
      costCenter: 'CostCenter',
      couponDeductionAmount: 'CouponDeductionAmount',
      currency: 'Currency',
      discountAmount: 'DiscountAmount',
      grossAmount: 'GrossAmount',
      instanceId: 'InstanceId',
      instanceSpec: 'InstanceSpec',
      internetIp: 'InternetIp',
      intranetIp: 'IntranetIp',
      lineItemId: 'LineItemId',
      lineItemType: 'LineItemType',
      listPrice: 'ListPrice',
      listPriceUnit: 'ListPriceUnit',
      payableAmount: 'PayableAmount',
      productCode: 'ProductCode',
      productName: 'ProductName',
      purchaseConfiguration: 'PurchaseConfiguration',
      region: 'Region',
      regionCode: 'RegionCode',
      resourceGroup: 'ResourceGroup',
      resourceId: 'ResourceId',
      resourceName: 'ResourceName',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerAccountId: 'ResourceOwnerAccountId',
      resourcePurchaseAccount: 'ResourcePurchaseAccount',
      resourcePurchaseAccountId: 'ResourcePurchaseAccountId',
      resourceTag: 'ResourceTag',
      serviceEntity: 'ServiceEntity',
      splitItemId: 'SplitItemId',
      splitItemName: 'SplitItemName',
      subscriptionDeductAmount: 'SubscriptionDeductAmount',
      subscriptionDeductGrossAmount: 'SubscriptionDeductGrossAmount',
      usage: 'Usage',
      usageUnit: 'UsageUnit',
      zone: 'Zone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      amountAfterDiscount: 'string',
      amountAfterSubscriptionDeduction: 'string',
      billingDate: 'string',
      billingItemCode: 'string',
      billingItemName: 'string',
      billingMonth: 'string',
      chargeDuration: 'string',
      chargeDurationUnit: 'string',
      commodityCode: 'string',
      commodityName: 'string',
      consumeType: 'string',
      costCategories: 'string',
      costCenter: 'string',
      couponDeductionAmount: 'string',
      currency: 'string',
      discountAmount: 'string',
      grossAmount: 'string',
      instanceId: 'string',
      instanceSpec: 'string',
      internetIp: 'string',
      intranetIp: 'string',
      lineItemId: 'string',
      lineItemType: 'string',
      listPrice: 'string',
      listPriceUnit: 'string',
      payableAmount: 'string',
      productCode: 'string',
      productName: 'string',
      purchaseConfiguration: 'string',
      region: 'string',
      regionCode: 'string',
      resourceGroup: 'string',
      resourceId: 'string',
      resourceName: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerAccountId: 'string',
      resourcePurchaseAccount: 'string',
      resourcePurchaseAccountId: 'string',
      resourceTag: 'string',
      serviceEntity: 'string',
      splitItemId: 'string',
      splitItemName: 'string',
      subscriptionDeductAmount: 'string',
      subscriptionDeductGrossAmount: 'string',
      usage: 'string',
      usageUnit: 'string',
      zone: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSplitDetailSummaryResponseBody extends $dara.Model {
  data?: ListSplitDetailSummaryResponseBodyData[];
  /**
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @example
   * example-next-token
   */
  nextToken?: string;
  /**
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListSplitDetailSummaryResponseBodyData },
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

