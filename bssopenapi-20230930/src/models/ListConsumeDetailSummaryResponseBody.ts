// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListConsumeDetailSummaryResponseBodyData extends $dara.Model {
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
   * 官网目录价 × 用量 × 时长
   */
  billingFormula?: string;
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
   * 云服务器（按量付费）
   */
  commodityName?: string;
  /**
   * @example
   * 后付费
   */
  consumeType?: string;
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
   * example-resource
   */
  instanceName?: string;
  /**
   * @example
   * ecs.g6.xlarge
   */
  instanceSpec?: string;
  /**
   * @example
   * 202508_0103v1_001_0c89...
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
   * 实例规格：ecs.g6.xlarge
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
   * i-example001
   */
  resourceId?: string;
  /**
   * @example
   * owner@example.com
   */
  resourceOwnerAccount?: string;
  /**
   * @example
   * 1234567890123457
   */
  resourceOwnerAccountId?: string;
  /**
   * @example
   * buyer@example.com
   */
  resourcePurchaseAccount?: string;
  /**
   * @example
   * 1234567890123456
   */
  resourcePurchaseAccountId?: string;
  /**
   * @example
   * 阿里云计算有限公司
   */
  serviceEntity?: string;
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
  static names(): { [key: string]: string } {
    return {
      amountAfterDiscount: 'AmountAfterDiscount',
      amountAfterSubscriptionDeduction: 'AmountAfterSubscriptionDeduction',
      billingDate: 'BillingDate',
      billingFormula: 'BillingFormula',
      billingItemCode: 'BillingItemCode',
      billingItemName: 'BillingItemName',
      billingMonth: 'BillingMonth',
      chargeDuration: 'ChargeDuration',
      chargeDurationUnit: 'ChargeDurationUnit',
      commodityCode: 'CommodityCode',
      commodityName: 'CommodityName',
      consumeType: 'ConsumeType',
      couponDeductionAmount: 'CouponDeductionAmount',
      currency: 'Currency',
      discountAmount: 'DiscountAmount',
      grossAmount: 'GrossAmount',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      instanceSpec: 'InstanceSpec',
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
      resourceId: 'ResourceId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerAccountId: 'ResourceOwnerAccountId',
      resourcePurchaseAccount: 'ResourcePurchaseAccount',
      resourcePurchaseAccountId: 'ResourcePurchaseAccountId',
      serviceEntity: 'ServiceEntity',
      subscriptionDeductAmount: 'SubscriptionDeductAmount',
      subscriptionDeductGrossAmount: 'SubscriptionDeductGrossAmount',
      usage: 'Usage',
      usageUnit: 'UsageUnit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      amountAfterDiscount: 'string',
      amountAfterSubscriptionDeduction: 'string',
      billingDate: 'string',
      billingFormula: 'string',
      billingItemCode: 'string',
      billingItemName: 'string',
      billingMonth: 'string',
      chargeDuration: 'string',
      chargeDurationUnit: 'string',
      commodityCode: 'string',
      commodityName: 'string',
      consumeType: 'string',
      couponDeductionAmount: 'string',
      currency: 'string',
      discountAmount: 'string',
      grossAmount: 'string',
      instanceId: 'string',
      instanceName: 'string',
      instanceSpec: 'string',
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
      resourceId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerAccountId: 'string',
      resourcePurchaseAccount: 'string',
      resourcePurchaseAccountId: 'string',
      serviceEntity: 'string',
      subscriptionDeductAmount: 'string',
      subscriptionDeductGrossAmount: 'string',
      usage: 'string',
      usageUnit: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListConsumeDetailSummaryResponseBody extends $dara.Model {
  data?: ListConsumeDetailSummaryResponseBodyData[];
  /**
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @example
   * eyJwYWdlIjoyfQ==
   */
  nextToken?: string;
  /**
   * @example
   * 12345678-1234-4ABC-8DEF-1234567890AB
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
      data: { 'type': 'array', 'itemType': ListConsumeDetailSummaryResponseBodyData },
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

