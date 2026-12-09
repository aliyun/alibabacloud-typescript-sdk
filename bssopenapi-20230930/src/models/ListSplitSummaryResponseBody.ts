// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSplitSummaryResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The amount after coupon deduction. This value equals AmountAfterPromotionDeduction minus CouponAmount.
   * 
   * @example
   * 85
   */
  amountAfterCouponDeduction?: string;
  /**
   * @remarks
   * The amount after discount. This is the amount after official website discounts and contract discounts are applied, but before coupons are deducted. If the savings plan deduction data is complete, this value equals ListPrice minus SavingPlanDeductListPrice minus PromotionAmount. If the savings plan deduction list price is unavailable, this value equals ListPrice minus PromotionAmount.
   * 
   * @example
   * 90
   */
  amountAfterPromotionDeduction?: string;
  /**
   * @remarks
   * The amount after savings plan deduction. This value equals ListPrice minus SavingPlanDeductListPrice. This field may be empty if no savings plan deduction data is available.
   * 
   * @example
   * 100
   */
  amountAfterSavingPlanDeduction?: string;
  /**
   * @remarks
   * The billing date. This is the date when the cloud service was consumed, in the yyyy-MM-dd format. This field has a value only when the data is aggregated by day.
   * 
   * @example
   * 2026-09-01
   */
  billingDate?: string;
  /**
   * @remarks
   * The billing item code. This is the billing item to which the cloud resource expense belongs. Whether this field has a value depends on the split bill record and summary data.
   * 
   * @example
   * example_billing_item
   */
  billingItemCode?: string;
  /**
   * @remarks
   * The billing item name.
   * 
   * @example
   * Sample billing item
   */
  billingItemName?: string;
  /**
   * @remarks
   * The billing month. This is the month to which the expense belongs, in the yyyy-MM format.
   * 
   * @example
   * 2026-09
   */
  billingMonth?: string;
  /**
   * @remarks
   * The usage. This is the total usage that is billed. You must interpret this value in the context of the product, billing item, and unit. Do not directly add usage values if the units or billing rules differ.
   * 
   * @example
   * 100
   */
  billingQuantity?: string;
  /**
   * @remarks
   * The usage unit. This is used in conjunction with BillingQuantity.
   * 
   * @example
   * GB
   */
  billingQuantityUnit?: string;
  /**
   * @remarks
   * The usage duration. This is the total duration of purchasing or using the cloud service. This field is used when the corresponding Billable methods include a duration component.
   * 
   * @example
   * 24
   */
  chargeDuration?: string;
  /**
   * @remarks
   * The duration unit. This is used in conjunction with ChargeDuration.
   * 
   * @example
   * Hours
   */
  chargeDurationUnit?: string;
  /**
   * @remarks
   * The display name of the billing method. The value is returned based on the language of the request, such as Subscription or Pay-as-you-go. To filter records, use Subscription or PayAsYouGo.
   * 
   * @example
   * Pay-as-you-go
   */
  chargeType?: string;
  /**
   * @remarks
   * The commodity code. This is the unique identifier of a specific commodity under a cloud service.
   * 
   * @example
   * oss
   */
  commodityCode?: string;
  /**
   * @remarks
   * The commodity name.
   * 
   * @example
   * Sample commodity
   */
  commodityName?: string;
  /**
   * @remarks
   * The display name of the transaction type. This identifies the transaction associated with the bill, such as new purchase, renewal, upgrade, downgrade, unsubscription, pay-as-you-go, or adjustment. Do not use the display name as the filter code for ConsumeType.
   * 
   * @example
   * Pay-as-you-go
   */
  consumeType?: string;
  /**
   * @remarks
   * The cost category. This indicates the cost category and category value to which the record belongs. The value is returned as a string and can be empty. The specific content is subject to the bill record.
   * 
   * @example
   * {"business":"commerce"}
   */
  costCategories?: string;
  /**
   * @remarks
   * The coupon deduction amount. This amount cannot be used for invoicing.
   * 
   * @example
   * 5
   */
  couponAmount?: string;
  /**
   * @remarks
   * The currency of the amounts and prices.
   * 
   * @example
   * CNY
   */
  currency?: string;
  /**
   * @remarks
   * The financial unit name. A financial unit is used to group or classify expenses and must be maintained by the user.
   * 
   * @example
   * engineering
   */
  financeUnitName?: string;
  /**
   * @remarks
   * The identifier of the summary record. This is used as an opaque string and can be empty. This identifier may change when summary dimensions such as resource groups and tags change.
   * 
   * @example
   * example-split-summary-key
   */
  hashKey?: string;
  /**
   * @remarks
   * The instance ID at the billing granularity. This is the dimension used for cost statistics and aggregation when the cloud service generates bills. This ID may differ from the resource ID.
   * 
   * @example
   * oss-cn-hangzhou-example
   */
  instanceId?: string;
  /**
   * @remarks
   * The resource name. This is the custom name assigned to the cloud resource by the user. Whether this field has a value depends on whether the product and resource information can be obtained.
   * 
   * @example
   * example-resource
   */
  instanceName?: string;
  /**
   * @remarks
   * The instance specifications. This describes the specifications of the resource or billing item associated with the current record.
   * 
   * @example
   * example.spec
   */
  instanceSpec?: string;
  /**
   * @remarks
   * The public IP address. This field is returned only if the product supports it and the relevant resource information can be obtained.
   * 
   * @example
   * 192.0.2.10
   */
  internetIp?: string;
  /**
   * @remarks
   * The private IP address. This field is returned only if the product supports it and the relevant resource information can be obtained.
   * 
   * @example
   * 10.0.0.10
   */
  intranetIp?: string;
  /**
   * @remarks
   * The display name of the line item type. This identifies the nature of the expense on the bill, such as subscription upfront fee, subscription unsubscription fee, pay-as-you-go fee, adjustment fee, or rounding fee. Do not use the display name as the filter code for LineItemType.
   * 
   * @example
   * Pay-as-you-go fee
   */
  lineItemType?: string;
  /**
   * @remarks
   * The total list price. This is the total list price of the selected configuration.
   * 
   * @example
   * 100
   */
  listPrice?: string;
  /**
   * @remarks
   * The price unit. This is used in conjunction with ListUnitPrice.
   * 
   * @example
   * CNY/GB
   */
  listPriceUnit?: string;
  /**
   * @remarks
   * The list unit price on the official website. Whether this field has a value depends on the split bill and summary data. Do not multiply the total usage by a single unit price to recalculate all bills.
   * 
   * @example
   * 1
   */
  listUnitPrice?: string;
  /**
   * @remarks
   * The product code. This is the unique identifier of a specific cloud service on Alibaba Cloud.
   * 
   * @example
   * oss
   */
  productCode?: string;
  /**
   * @remarks
   * The product name.
   * 
   * @example
   * Object Storage Service
   */
  productName?: string;
  /**
   * @remarks
   * The discount amount. This is the total discount applied to the bill, including official website discounts and contract discounts.
   * 
   * @example
   * 10
   */
  promotionAmount?: string;
  /**
   * @remarks
   * The purchase configuration for billable items, which describes the configurations related to the billable item.
   * 
   * @example
   * Sample configuration
   */
  purchaseConfiguration?: string;
  /**
   * @remarks
   * The region code. This is the code of the logical region where the cloud resource is located.
   * 
   * @example
   * cn-hangzhou
   */
  regionCode?: string;
  /**
   * @remarks
   * The region name. This indicates the region selected when the order was placed.
   * 
   * @example
   * China (Hangzhou)
   */
  regionName?: string;
  /**
   * @remarks
   * The payable amount, including tax. This is the actual amount the user must pay after all discounts, savings plan deductions, and coupons are applied. If all amount fields are populated, this value equals ListPrice minus SavingPlanDeductListPrice minus PromotionAmount minus CouponAmount. Use this field to verify expenses. If other amount fields are missing, do not treat null values as zeros to calculate the payable amount.
   * 
   * @example
   * 85
   */
  requireAmount?: string;
  /**
   * @remarks
   * The resource group. This is the group to which the cloud resource belongs, as configured in the Resource Management console.
   * 
   * @example
   * production
   */
  resourceGroup?: string;
  /**
   * @remarks
   * The resource ID. This is the identifier used to uniquely identify a resource in a cloud service.
   * 
   * @example
   * example-bucket
   */
  resourceId?: string;
  /**
   * @remarks
   * The ID of the resource ownership account. This is the ID of the account that actually uses the resource, which may differ from the purchasing account.
   * 
   * @example
   * 1234567890123456
   */
  resourceOwnerAccountId?: string;
  /**
   * @remarks
   * The name of the resource ownership account.
   * 
   * @example
   * owner@example.com
   */
  resourceOwnerAccountName?: string;
  /**
   * @remarks
   * The ID of the purchasing account. This is the ID of the account that purchased the resource.
   * 
   * @example
   * 1234567890123456
   */
  resourcePurchaseAccountId?: string;
  /**
   * @remarks
   * The name of the purchasing account.
   * 
   * @example
   * buyer@example.com
   */
  resourcePurchaseAccountName?: string;
  /**
   * @remarks
   * The resource tag. This is the custom tag added to the Alibaba Cloud resource. The value is returned as a string and can be empty.
   * 
   * @example
   * env prod
   */
  resourceTag?: string;
  /**
   * @remarks
   * The savings plan deduction amount. This is the committed spend consumed by the savings plan itself. This field has a different meaning from SavingPlanDeductListPrice. The two fields are not interchangeable, and this amount must not be deducted from the payable amount again.
   * 
   * @example
   * 0
   */
  savingPlanDeductAmount?: string;
  /**
   * @remarks
   * The total list price deducted by the savings plan. This is the total list price of the pay-as-you-go cloud resources that are offset by the savings plan.
   * 
   * @example
   * 0
   */
  savingPlanDeductListPrice?: string;
  /**
   * @remarks
   * The service entity. This is the name of the company that provides the product or service. Alibaba Cloud offers a wide range of products, and some products may be provided by different companies.
   * 
   * @example
   * Sample service entity
   */
  serviceEntity?: string;
  /**
   * @remarks
   * The split item ID. This is the code that corresponds to the specific split granularity of the bill. For example, if OSS is split by bucket, this is the bucket code. This field may be empty for records that are not split.
   * 
   * @example
   * example-bucket
   */
  splitItemId?: string;
  /**
   * @remarks
   * The split item name. This is the name that corresponds to the specific split granularity of the bill.
   * 
   * @example
   * example-bucket
   */
  splitItemName?: string;
  /**
   * @remarks
   * The zone. A display name may be returned.
   * 
   * @example
   * China (Hangzhou) Zone I
   */
  zone?: string;
  static names(): { [key: string]: string } {
    return {
      amountAfterCouponDeduction: 'AmountAfterCouponDeduction',
      amountAfterPromotionDeduction: 'AmountAfterPromotionDeduction',
      amountAfterSavingPlanDeduction: 'AmountAfterSavingPlanDeduction',
      billingDate: 'BillingDate',
      billingItemCode: 'BillingItemCode',
      billingItemName: 'BillingItemName',
      billingMonth: 'BillingMonth',
      billingQuantity: 'BillingQuantity',
      billingQuantityUnit: 'BillingQuantityUnit',
      chargeDuration: 'ChargeDuration',
      chargeDurationUnit: 'ChargeDurationUnit',
      chargeType: 'ChargeType',
      commodityCode: 'CommodityCode',
      commodityName: 'CommodityName',
      consumeType: 'ConsumeType',
      costCategories: 'CostCategories',
      couponAmount: 'CouponAmount',
      currency: 'Currency',
      financeUnitName: 'FinanceUnitName',
      hashKey: 'HashKey',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      instanceSpec: 'InstanceSpec',
      internetIp: 'InternetIp',
      intranetIp: 'IntranetIp',
      lineItemType: 'LineItemType',
      listPrice: 'ListPrice',
      listPriceUnit: 'ListPriceUnit',
      listUnitPrice: 'ListUnitPrice',
      productCode: 'ProductCode',
      productName: 'ProductName',
      promotionAmount: 'PromotionAmount',
      purchaseConfiguration: 'PurchaseConfiguration',
      regionCode: 'RegionCode',
      regionName: 'RegionName',
      requireAmount: 'RequireAmount',
      resourceGroup: 'ResourceGroup',
      resourceId: 'ResourceId',
      resourceOwnerAccountId: 'ResourceOwnerAccountId',
      resourceOwnerAccountName: 'ResourceOwnerAccountName',
      resourcePurchaseAccountId: 'ResourcePurchaseAccountId',
      resourcePurchaseAccountName: 'ResourcePurchaseAccountName',
      resourceTag: 'ResourceTag',
      savingPlanDeductAmount: 'SavingPlanDeductAmount',
      savingPlanDeductListPrice: 'SavingPlanDeductListPrice',
      serviceEntity: 'ServiceEntity',
      splitItemId: 'SplitItemId',
      splitItemName: 'SplitItemName',
      zone: 'Zone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      amountAfterCouponDeduction: 'string',
      amountAfterPromotionDeduction: 'string',
      amountAfterSavingPlanDeduction: 'string',
      billingDate: 'string',
      billingItemCode: 'string',
      billingItemName: 'string',
      billingMonth: 'string',
      billingQuantity: 'string',
      billingQuantityUnit: 'string',
      chargeDuration: 'string',
      chargeDurationUnit: 'string',
      chargeType: 'string',
      commodityCode: 'string',
      commodityName: 'string',
      consumeType: 'string',
      costCategories: 'string',
      couponAmount: 'string',
      currency: 'string',
      financeUnitName: 'string',
      hashKey: 'string',
      instanceId: 'string',
      instanceName: 'string',
      instanceSpec: 'string',
      internetIp: 'string',
      intranetIp: 'string',
      lineItemType: 'string',
      listPrice: 'string',
      listPriceUnit: 'string',
      listUnitPrice: 'string',
      productCode: 'string',
      productName: 'string',
      promotionAmount: 'string',
      purchaseConfiguration: 'string',
      regionCode: 'string',
      regionName: 'string',
      requireAmount: 'string',
      resourceGroup: 'string',
      resourceId: 'string',
      resourceOwnerAccountId: 'string',
      resourceOwnerAccountName: 'string',
      resourcePurchaseAccountId: 'string',
      resourcePurchaseAccountName: 'string',
      resourceTag: 'string',
      savingPlanDeductAmount: 'string',
      savingPlanDeductListPrice: 'string',
      serviceEntity: 'string',
      splitItemId: 'string',
      splitItemName: 'string',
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

export class ListSplitSummaryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The array of split bill summary records returned in the current request. This array may be empty if no matching records are found.
   * 
   * @example
   * []
   */
  data?: ListSplitSummaryResponseBodyData[];
  /**
   * @remarks
   * The maximum number of records per page for the current query.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token used to query the next page. If the token is not empty, pass it as the NextToken parameter in the next request. If the token is empty or not returned, no more pages are available. Continue querying as long as the token is not empty, even if the number of returned records is less than MaxResults or the current page is empty.
   * 
   * @example
   * opaque-token-example
   */
  nextToken?: string;
  /**
   * @remarks
   * The unique identifier of the request, which is used to locate the request.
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
      data: { 'type': 'array', 'itemType': ListSplitSummaryResponseBodyData },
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

