// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSplitSummaryResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The amount after coupon deduction, which equals AmountAfterPromotionDeduction minus CouponAmount.
   * 
   * @example
   * 85
   */
  amountAfterCouponDeduction?: string;
  /**
   * @remarks
   * The amount after discount, which is the amount after official discounts and contract discounts are applied, but before coupon deductions. When savings plan deduction data is complete, it equals ListPrice minus SavingPlanDeductListPrice minus PromotionAmount. When the savings plan deduction list price is unavailable, it is calculated as ListPrice minus PromotionAmount.
   * 
   * @example
   * 90
   */
  amountAfterPromotionDeduction?: string;
  /**
   * @remarks
   * The amount after savings plan deduction, which equals ListPrice minus SavingPlanDeductListPrice. This field may be empty if there is no data related to savings plan deduction.
   * 
   * @example
   * 100
   */
  amountAfterSavingPlanDeduction?: string;
  /**
   * @remarks
   * The billing date, which is the date when the user consumed the cloud product. Format: yyyy-MM-dd. This field has a value only when data is summarized by day.
   * 
   * @example
   * 2026-09-01
   */
  billingDate?: string;
  /**
   * @remarks
   * The billing item code, which is the billing item to which the cloud resource cost belongs. Whether this field has a value depends on the split bill records and summary data.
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
   * The billing month, which is the month to which the cost belongs. Format: yyyy-MM.
   * 
   * @example
   * 2026-09
   */
  billingMonth?: string;
  /**
   * @remarks
   * The usage, which is the total usage that is ultimately billed. This field must be understood in combination with the product, billing item, and unit. Do not directly add values if the units or billing rules are different.
   * 
   * @example
   * 100
   */
  billingQuantity?: string;
  /**
   * @remarks
   * The usage unit, used in conjunction with BillingQuantity.
   * 
   * @example
   * GB
   */
  billingQuantityUnit?: string;
  /**
   * @remarks
   * The duration, which is the total duration of purchasing or using cloud products. This field is used when the corresponding billing methods include duration.
   * 
   * @example
   * 24
   */
  chargeDuration?: string;
  /**
   * @remarks
   * The duration unit, used in conjunction with ChargeDuration.
   * 
   * @example
   * Hours
   */
  chargeDurationUnit?: string;
  /**
   * @remarks
   * The display name of the billing method, returned in the requested language, such as subscription or pay-as-you-go. Use Subscription or PayAsYouGo for filtering.
   * 
   * @example
   * Pay-as-you-go
   */
  chargeType?: string;
  /**
   * @remarks
   * The commodity code, which is the unique identifier of a specific commodity under a cloud product.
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
   * The display name of the transaction type, which identifies the transaction corresponding to the bill, such as new purchase, renewal, upgrade, downgrade, unsubscription, pay-as-you-go, and adjustment. Do not use the display name as the ConsumeType filter code.
   * 
   * @example
   * Pay-as-you-go
   */
  consumeType?: string;
  /**
   * @remarks
   * The cost categories, which indicate the cost category and category value to which the record belongs. This field is returned as a string. The specific content depends on the billing record and can be empty.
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
   * The currency corresponding to the amounts and prices.
   * 
   * @example
   * CNY
   */
  currency?: string;
  /**
   * @remarks
   * The finance unit name. A finance unit is a unit used to group or classify expenses and must be maintained by the user.
   * 
   * @example
   * engineering
   */
  financeUnitName?: string;
  /**
   * @remarks
   * The identifier of the summary record, used as an opaque string. It can be empty. This identifier may change when summary dimensions such as resource groups or tags change.
   * 
   * @example
   * example-split-summary-key
   */
  hashKey?: string;
  /**
   * @remarks
   * The instance ID at the billing granularity, which is the dimension for cost statistics and summary when a cloud product generates a bill. It may differ from the resource ID.
   * 
   * @example
   * oss-cn-hangzhou-example
   */
  instanceId?: string;
  /**
   * @remarks
   * The resource name, which is the custom name given to the cloud resource by the user. Whether this field has a value depends on whether the product and resource information can be obtained.
   * 
   * @example
   * example-resource
   */
  instanceName?: string;
  /**
   * @remarks
   * The specifications, which describe the specifications of the resource or billing item associated with this record.
   * 
   * @example
   * example.spec
   */
  instanceSpec?: string;
  /**
   * @remarks
   * The public IP address. This field is returned only when the product supports it and the relevant resource information can be obtained.
   * 
   * @example
   * 192.0.2.10
   */
  internetIp?: string;
  /**
   * @remarks
   * The private IP address. This field is returned only when the product supports it and the relevant resource information can be obtained.
   * 
   * @example
   * 10.0.0.10
   */
  intranetIp?: string;
  /**
   * @remarks
   * The display name of the line item type, which identifies the nature of the cost generated by the bill, such as subscription prepaid fees, subscription unsubscription fees, pay-as-you-go fees for cloud resources, adjustment fees, and round-down fees. Do not use the display name as the LineItemType filter code.
   * 
   * @example
   * Pay-as-you-go fees for cloud resources
   */
  lineItemType?: string;
  /**
   * @remarks
   * The total list price, which is the total list price of the selected configuration.
   * 
   * @example
   * 100
   */
  listPrice?: string;
  /**
   * @remarks
   * The price unit, used in conjunction with ListUnitPrice.
   * 
   * @example
   * CNY/GB
   */
  listPriceUnit?: string;
  /**
   * @remarks
   * The official list price, which is the list unit price of the commodity. Whether this field has a value depends on the split bill and summary data. Do not multiply the total usage by a unit price to recalculate all bills.
   * 
   * @example
   * 1
   */
  listUnitPrice?: string;
  /**
   * @remarks
   * The product code, which is the unique identifier of a specific cloud product on Alibaba Cloud.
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
   * Object Storage Service (OSS)
   */
  productName?: string;
  /**
   * @remarks
   * The discount amount, which is the total discount applied to the bill, including official discounts and contract discounts.
   * 
   * @example
   * 10
   */
  promotionAmount?: string;
  /**
   * @remarks
   * The billable item selection configuration, which describes the configurations related to the billable item.
   * 
   * @example
   * Sample configuration
   */
  purchaseConfiguration?: string;
  /**
   * @remarks
   * The region code, which is the logical region code where the cloud resource is located.
   * 
   * @example
   * cn-hangzhou
   */
  regionCode?: string;
  /**
   * @remarks
   * The region name, which indicates the region selected when the order was placed.
   * 
   * @example
   * China East 1 (Hangzhou)
   */
  regionName?: string;
  /**
   * @remarks
   * The payable amount (tax-inclusive), which is the actual amount the user needs to pay after various discounts, savings plan deductions, and coupon deductions are applied. When all amounts are complete, it equals ListPrice minus SavingPlanDeductListPrice minus PromotionAmount minus CouponAmount. Use this field for cost verification. If other amount fields are missing, do not treat null values as zero to calculate the payable amount.
   * 
   * @example
   * 85
   */
  requireAmount?: string;
  /**
   * @remarks
   * The resource group, which is the group of cloud resources configured by the user in the Resource Management console.
   * 
   * @example
   * production
   */
  resourceGroup?: string;
  /**
   * @remarks
   * The resource ID, which is the identifier used to uniquely identify a resource in a cloud product.
   * 
   * @example
   * example-bucket
   */
  resourceId?: string;
  /**
   * @remarks
   * The resource ownership account ID, which is the ID of the account that actually uses the resource. It may differ from the purchasing account.
   * 
   * @example
   * 1234567890123456
   */
  resourceOwnerAccountId?: string;
  /**
   * @remarks
   * The resource ownership account name.
   * 
   * @example
   * owner@example.com
   */
  resourceOwnerAccountName?: string;
  /**
   * @remarks
   * The resource purchasing account ID, which is the ID of the account that purchases the resource.
   * 
   * @example
   * 1234567890123456
   */
  resourcePurchaseAccountId?: string;
  /**
   * @remarks
   * The resource purchasing account name.
   * 
   * @example
   * buyer@example.com
   */
  resourcePurchaseAccountName?: string;
  /**
   * @remarks
   * The resource tags, which are custom tags added by users to Alibaba Cloud resources. This field is returned as a string and can be empty.
   * 
   * @example
   * env prod
   */
  resourceTag?: string;
  /**
   * @remarks
   * The savings plan deduction amount, which is the committed spend consumed by the savings plan itself. This field differs in meaning from SavingPlanDeductListPrice. They are not interchangeable, and this amount must not be deducted from the payable amount again.
   * 
   * @example
   * 0
   */
  savingPlanDeductAmount?: string;
  /**
   * @remarks
   * The savings plan deduction list price, which is the total list price of the pay-as-you-go cloud resources deducted by the savings plan.
   * 
   * @example
   * 0
   */
  savingPlanDeductListPrice?: string;
  /**
   * @remarks
   * The service entity, which is the name of the company that provides the product or service. Alibaba Cloud sells a wide range of products, and some products may be provided by different companies.
   * 
   * @example
   * Sample service entity
   */
  serviceEntity?: string;
  /**
   * @remarks
   * The split item ID, which is the code corresponding to the specific split granularity of the bill, such as the bucket code when OSS is split by bucket. This field may be empty for records that are not split.
   * 
   * @example
   * example-bucket
   */
  splitItemId?: string;
  /**
   * @remarks
   * The split item name, which is the name corresponding to the specific split granularity of the bill.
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
   * China East 1 (Hangzhou) Zone I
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
   * The array of split bill summary records returned in this request. It may be empty if no matching records are found.
   * 
   * @example
   * []
   */
  data?: ListSplitSummaryResponseBodyData[];
  /**
   * @remarks
   * The maximum number of records per page used for this query.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The query token for the next page. If it is not empty, use it as the NextToken for the next request. If it is empty or not returned, the query ends. Even if the actual number of returned records is less than MaxResults or the current page is empty, continue querying as long as the token is not empty.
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

