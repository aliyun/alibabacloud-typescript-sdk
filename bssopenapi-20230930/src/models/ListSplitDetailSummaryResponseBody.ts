// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSplitDetailSummaryResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The amount after discount. The amount after deducting the subscription-covered portion and the bill discount, which still includes the portion that can be offset by coupons.
   * AmountAfterDiscount = GrossAmount - SubscriptionDeductGrossAmount - DiscountAmount.
   * 
   * @example
   * 0
   */
  amountAfterDiscount?: string;
  /**
   * @remarks
   * The amount after subscription deduction. The remaining pay-as-you-go cost after deducting the gross amount of the subscription-covered portion from the total gross amount.
   * AmountAfterSubscriptionDeduction = GrossAmount - SubscriptionDeductGrossAmount.
   * In the example, the 5 CNY pay-as-you-go cost is fully covered by the savings plan, leaving 0 CNY.
   * 
   * @example
   * 0
   */
  amountAfterSubscriptionDeduction?: string;
  /**
   * @remarks
   * The billing date. The date when the customer incurred consumption by using cloud products. For daily summaries, this value is returned in the yyyy-MM-dd format. For example, August 6, 2025 is returned as 2025-08-06.
   * 
   * @example
   * 2025-08-06
   */
  billingDate?: string;
  /**
   * @remarks
   * The billing item code. Identifies the specific item within the commodity that incurred the cost. In the new version of the bill, the billing item code for the instance type of the ECS commodity is instance_type.
   * 
   * @example
   * instance_type
   */
  billingItemCode?: string;
  /**
   * @remarks
   * The billing item name. Indicates the specific charge item to which this cloud resource cost belongs, such as the instance type of ECS.
   * 
   * @example
   * Instance type
   */
  billingItemName?: string;
  /**
   * @remarks
   * The billing month. The month to which the bill belongs as listed in the contract. The API returns this value in the yyyy-MM format. For example, August 2025 is returned as 2025-08.
   * 
   * @example
   * 2025-08
   */
  billingMonth?: string;
  /**
   * @remarks
   * The duration. The duration that is billed when purchasing or using the cloud product. If the duration is offset by benefits such as reserved instances, the billed duration is equal to the duration before the offset minus the offset duration.
   * 
   * @example
   * 1
   */
  chargeDuration?: string;
  /**
   * @remarks
   * The duration unit. Used to explain the value of ChargeDuration. For example, 1 hour corresponds to the value 1 and the unit Hour.
   * 
   * @example
   * Hour
   */
  chargeDurationUnit?: string;
  /**
   * @remarks
   * The commodity code. Identifies a specific commodity sold under the cloud product. For example, the ECS product also includes the snapshot commodity with the code snapshot.
   * 
   * @example
   * ecs
   */
  commodityCode?: string;
  /**
   * @remarks
   * The commodity name. The name of the commodity sold corresponding to CommodityCode. For example, when the commodity code is snapshot, the commodity name is snapshot.
   * 
   * @example
   * Elastic Computing Service server - Pay-as-you-go
   */
  commodityName?: string;
  /**
   * @remarks
   * The transaction type. A subscription order can correspond to a new purchase, renewal, downgrade, upgrade, unsubscription, or exchange. Pay-as-you-go corresponds to postpaid. An increase or decrease in a historical bill corresponds to an adjustment. An installment business can correspond to a fixed-fee installment.
   * 
   * @example
   * Postpaid
   */
  consumeType?: string;
  /**
   * @remarks
   * The cost category. Records the name and value of the cost category that this cost matches, returned as a string. The example indicates that this cost is classified under the Retail value in the Business Line category.
   * 
   * @example
   * {"Business Line":"Retail"}
   */
  costCategories?: string;
  /**
   * @remarks
   * The cost center. A cost classification unit maintained by the customer, which can be used to allocate split bill costs by department or project.
   * 
   * @example
   * R&D Department
   */
  costCenter?: string;
  /**
   * @remarks
   * The coupon deduction amount. The amount offset by coupons for this bill. This amount cannot be used for invoicing.
   * 
   * @example
   * 0
   */
  couponDeductionAmount?: string;
  /**
   * @remarks
   * The currency. Indicates the currency used for the list price. CNY indicates Chinese Yuan.
   * 
   * @example
   * CNY
   */
  currency?: string;
  /**
   * @remarks
   * The discount amount. The total amount of discounts enjoyed by this bill, including official website discounts and contract discounts. The coupon deduction amount is separately listed in CouponDeductionAmount.
   * 
   * @example
   * 0
   */
  discountAmount?: string;
  /**
   * @remarks
   * The gross amount. The total cost calculated based on the list price of the resource configuration selected by the customer. In the savings plan example in the documentation, 5 instances run for 1 hour each, and the list price per instance per hour is 1 CNY, resulting in a total gross amount of 5 CNY.
   * 
   * @example
   * 5
   */
  grossAmount?: string;
  /**
   * @remarks
   * The instance ID at the billing granularity. The cloud product aggregates costs based on this object. The billing granularity varies for different products. If the billing object is inconsistent with the resource granularity managed by the enterprise, costs can be further aggregated by attached resource.
   * 
   * @example
   * i-example001
   */
  instanceId?: string;
  /**
   * @remarks
   * The instance specification. Indicates the cloud resource specification corresponding to this billing item. For example, ecs.g6.xlarge is an ECS instance type.
   * 
   * @example
   * ecs.g6.xlarge
   */
  instanceSpec?: string;
  /**
   * @remarks
   * The public IP address. The public IP address of the cloud resource corresponding to the bill.
   * 
   * @example
   * 203.0.113.10
   */
  internetIp?: string;
  /**
   * @remarks
   * The private IP address. The IP address of the cloud resource corresponding to the bill in the private network.
   * 
   * @example
   * 10.0.0.10
   */
  intranetIp?: string;
  /**
   * @remarks
   * The ID of the split bill summary record. Used to identify a record in the current daily or monthly summary result.
   * 
   * @example
   * example-line-001
   */
  lineItemId?: string;
  /**
   * @remarks
   * The line item type. Indicates the cause of the cost. Subscription prepaid costs are incurred when paying for subscription, resource plan, or savings plan orders. Subscription postpaid costs correspond to the postpaid portion of a subscription. Subscription unsubscription costs correspond to unsubscription refunds. Pay-as-you-go costs for cloud resources are generated based on the actual usage within the billing cycle. Other types include adjustment costs, rounding costs, minimum commitment and cap costs, and commission costs.
   * 
   * @example
   * Pay-as-you-go costs for cloud resources
   */
  lineItemType?: string;
  /**
   * @remarks
   * The list price. The list unit price applicable to the commodity billing item. For example, when ECS is priced by instance and by hour, this parameter specifies the list unit price per instance per hour.
   * 
   * @example
   * 1
   */
  listPrice?: string;
  /**
   * @remarks
   * The price unit. The pricing unit of the list price, corresponding to the usage and duration units of the billing item.
   * 
   * @example
   * CNY/Instance/Hour
   */
  listPriceUnit?: string;
  /**
   * @remarks
   * <props="china">The payable amount (tax-inclusive): the actual amount payable by the user after enjoying subscription deduction, discounts, and coupon deduction.
   * Payable amount = GrossAmount - SubscriptionDeductGrossAmount - DiscountAmount - CouponDeductionAmount.
   * <props="intl">The payable amount: the actual amount payable by the user after enjoying subscription deduction, discounts, and coupon deduction. Taxes are listed separately as an independent line item type, so the payable amount in a single bill line is tax-exclusive.
   * Payable amount = GrossAmount - SubscriptionDeductGrossAmount - DiscountAmount - CouponDeductionAmount.
   * 
   * @example
   * 0
   */
  payableAmount?: string;
  /**
   * @remarks
   * The product code. Identifies the Alibaba Cloud product that incurred the cost. You can also verify the cost by specific commodity and billing item under the product.
   * 
   * @example
   * ecs
   */
  productCode?: string;
  /**
   * @remarks
   * The product name. The name of the cloud product corresponding to ProductCode.
   * 
   * @example
   * Elastic Compute Service
   */
  productName?: string;
  /**
   * @remarks
   * The purchase configuration. Describes the configuration adopted for the current billing item, such as the vCPU and memory combination corresponding to the instance type.
   * 
   * @example
   * 4 vCPU 16 GiB
   */
  purchaseConfiguration?: string;
  /**
   * @remarks
   * The region. The region selected when placing an order for a product deployed across regions, corresponding to RegionCode.
   * 
   * @example
   * China (Shanghai)
   */
  region?: string;
  /**
   * @remarks
   * The region code. The standard code of the logical region to which the cloud resource belongs. For example, cn-beijing indicates China (Beijing) and cn-shanghai indicates China (Shanghai).
   * 
   * @example
   * cn-shanghai
   */
  regionCode?: string;
  /**
   * @remarks
   * The resource group. The group specified by the customer for the cloud resource in the Resource Management console.
   * 
   * @example
   * Production environment
   */
  resourceGroup?: string;
  /**
   * @remarks
   * The resource ID. The identifier used to uniquely identify the resource in the cloud product, allowing the customer to verify the cost by actual cloud resource.
   * 
   * @example
   * i-example001
   */
  resourceId?: string;
  /**
   * @remarks
   * The resource name. The name set by the customer for the cloud resource, which can be used to identify the resource in the bill.
   * 
   * @example
   * web-prod-01
   */
  resourceName?: string;
  /**
   * @remarks
   * The resource ownership account. The name of the account that actually uses the cloud resource instance, corresponding to ResourceOwnerAccountId.
   * 
   * @example
   * owner@example.com
   */
  resourceOwnerAccount?: string;
  /**
   * @remarks
   * The ID of the resource ownership account. Identifies the account that actually uses the cloud resource instance, which can be different from the ID of the account that purchased the instance.
   * 
   * @example
   * 1000000000000002
   */
  resourceOwnerAccountId?: string;
  /**
   * @remarks
   * The resource purchase account. The name of the Alibaba Cloud account that purchased the cloud resource instance, corresponding to ResourcePurchaseAccountId.
   * 
   * @example
   * purchase@example.com
   */
  resourcePurchaseAccount?: string;
  /**
   * @remarks
   * The ID of the resource purchase account. Identifies the Alibaba Cloud account that purchased the cloud resource instance.
   * 
   * @example
   * 1000000000000001
   */
  resourcePurchaseAccountId?: string;
  /**
   * @remarks
   * The resource tag. The key-value pair added by the customer to the cloud resource. In the example, the tag key is department and the tag value is R&D.
   * 
   * @example
   * {"department":"R&D"}
   */
  resourceTag?: string;
  /**
   * @remarks
   * The service entity. The company that provides the product or service listed in the bill. The service entity may vary for different products.
   * 
   * @example
   * Alibaba Cloud Computing Ltd
   */
  serviceEntity?: string;
  /**
   * @remarks
   * The ID of the attached resource. The identity of the specific object to which the cost is split. When billed by OSS bucket, this parameter returns the identity of the corresponding bucket. When billed by elastic IP address (EIP) under an Internet Shared Bandwidth, this parameter returns the identity of the corresponding EIP.
   * 
   * @example
   * example-bucket
   */
  splitItemId?: string;
  /**
   * @remarks
   * The name of the attached resource. The name of the specific object to which this cost is split. For example, when Object Storage Service (OSS) is billed by bucket, this parameter returns the name of the corresponding bucket.
   * 
   * @example
   * example-bucket
   */
  splitItemName?: string;
  /**
   * @remarks
   * The subscription deduction amount. The committed spend actually consumed by the savings plan to cover the pay-as-you-go costs. In the example, the 5 CNY list price is offset at a 40% discount, consuming 2 CNY of the committed spend.
   * 
   * @example
   * 2
   */
  subscriptionDeductAmount?: string;
  /**
   * @remarks
   * The subscription deducted gross amount. The pay-as-you-go resource costs covered by the savings plan are valued at the list price. In the documentation example, 5 instances run for 1 hour each, and the list price per instance per hour is 1 CNY, resulting in a total deducted gross amount of 5 CNY.
   * 
   * @example
   * 5
   */
  subscriptionDeductGrossAmount?: string;
  /**
   * @remarks
   * The usage. The actual quantity that enters the billing formula after purchasing or using the cloud product. When the usage is offset by a resource plan or free quota, the billed usage is equal to the usage before the offset minus the offset usage.
   * 
   * @example
   * 5
   */
  usage?: string;
  /**
   * @remarks
   * The usage unit. Used to explain the value of Usage. The specific unit varies depending on the billing item.
   * 
   * @example
   * Instance
   */
  usageUnit?: string;
  /**
   * @remarks
   * The zone. The specific zone within the region where the cloud resource is deployed.
   * 
   * @example
   * Shanghai Zone B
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
  /**
   * @remarks
   * The split bill summary records for the current page. Each record corresponds to a split bill summary result at the selected daily or monthly granularity.
   */
  data?: ListSplitDetailSummaryResponseBodyData[];
  /**
   * @remarks
   * The maximum number of records returned per page for this query.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor for the next page. An empty value indicates that the last page is reached.
   * 
   * @example
   * example-next-token
   */
  nextToken?: string;
  /**
   * @remarks
   * The unique identifier for this API request. You can provide this value when troubleshooting issues.
   * 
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

