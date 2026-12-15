// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListConsumeDetailSummaryResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The amount after discount. The amount after deducting the portion covered by the savings plan and the bill discounts. This amount still includes the portion that can be deducted by coupons.
   * 
   * Amount after discount (AmountAfterDiscount) = Gross amount (GrossAmount) - Gross amount deducted by the savings plan (SubscriptionDeductGrossAmount) - Discount amount (DiscountAmount).
   * 
   * @example
   * 0
   */
  amountAfterDiscount?: string;
  /**
   * @remarks
   * The amount after savings plan deduction. The remaining pay-as-you-go fees after deducting the list price of the portion covered by the savings plan from the gross amount.
   * 
   * Amount after savings plan deduction (AmountAfterSubscriptionDeduction) = Gross amount (GrossAmount) - Gross amount deducted by the savings plan (SubscriptionDeductGrossAmount).
   * 
   * @example
   * 0
   */
  amountAfterSubscriptionDeduction?: string;
  /**
   * @remarks
   * The billing date. The date when the user incurred consumption by using the cloud product. The API uses the YYYY-MM-DD format. This field may be empty when summarized by month.
   * 
   * @example
   * 2025-08-06
   */
  billingDate?: string;
  /**
   * @remarks
   * The billing formula. Describes how the list price of this record is calculated. The specific formula depends on the billing item.
   * 
   * @example
   * List price × Usage × Duration
   */
  billingFormula?: string;
  /**
   * @remarks
   * The billing item code, which identifies the billing item to which this cloud resource fee belongs. An example is the billing item code for the ECS instance type in the new bill.
   * 
   * @example
   * instance_type
   */
  billingItemCode?: string;
  /**
   * @remarks
   * The billing item name, which is the name of the billing item to which this cloud resource fee belongs in the bill.
   * 
   * @example
   * Instance type
   */
  billingItemName?: string;
  /**
   * @remarks
   * The billing month. Corresponds to the billing month listed in the contract. The API uses the YYYY-MM format.
   * 
   * @example
   * 2025-08
   */
  billingMonth?: string;
  /**
   * @remarks
   * The duration. The duration involved in billing when purchasing or using the cloud product. If duration deduction occurs, the value is the duration before deduction minus the deducted duration. This field has a value only when the billing formula includes duration.
   * 
   * @example
   * 1
   */
  chargeDuration?: string;
  /**
   * @remarks
   * The duration unit, which indicates the time unit used to measure ChargeDuration, such as hours or days.
   * 
   * @example
   * Hour
   */
  chargeDurationUnit?: string;
  /**
   * @remarks
   * The commodity code, used to uniquely identify the specific commodity sold under the cloud product.
   * 
   * @example
   * ecs
   */
  commodityCode?: string;
  /**
   * @remarks
   * The commodity name, which is the specific commodity name corresponding to CommodityCode under the cloud product.
   * 
   * @example
   * Elastic Compute Service (Pay-as-you-go)
   */
  commodityName?: string;
  /**
   * @remarks
   * The transaction type. Indicates the transaction that generated the bill, including new purchase, renewal, downgrade, upgrade, unsubscription, exchange, fixed-fee installment, pay-as-you-go, and adjustment. For example, the transaction type for pay-as-you-go products is pay-as-you-go, and a subscription order that is refunded after payment corresponds to unsubscription.
   * 
   * @example
   * Pay-as-you-go
   */
  consumeType?: string;
  /**
   * @remarks
   * The coupon deduction amount. The amount deducted by using coupons in the bill. This portion of the amount cannot be invoiced.
   * 
   * @example
   * 0
   */
  couponDeductionAmount?: string;
  /**
   * @remarks
   * The pricing currency. The currency used for the list price. For example, CNY indicates Chinese Yuan.
   * 
   * @example
   * CNY
   */
  currency?: string;
  /**
   * @remarks
   * The discount amount. The total amount of discounts enjoyed by this bill, including official website discounts and contract discounts.
   * 
   * @example
   * 0
   */
  discountAmount?: string;
  /**
   * @remarks
   * The gross amount. The total amount calculated based on the list price, according to the resource configuration selected by the user and the corresponding billing formula.
   * 
   * @example
   * 5
   */
  grossAmount?: string;
  /**
   * @remarks
   * The instance ID (billing granularity). Identifies the instance used by the cloud product to collect and aggregate fees. The billing granularity varies by product. If it is inconsistent with the resource management granularity, fees must be split to reconcile based on actual resources.
   * 
   * @example
   * i-example001
   */
  instanceId?: string;
  /**
   * @remarks
   * The resource name. The custom name set by the user for the cloud resource, which is displayed as Resource Name in the bill details.
   * 
   * @example
   * example-resource
   */
  instanceName?: string;
  /**
   * @remarks
   * The specification. Describes the specification corresponding to the billing item in the bill, such as the instance type of ECS.
   * 
   * @example
   * ecs.g6.xlarge
   */
  instanceSpec?: string;
  /**
   * @remarks
   * The bill line item ID, used to identify the record in this summary. For examples, refer to the truncated format of the bill detail ID in the Help Center. The actual value is subject to the API response.
   * 
   * @example
   * 202508_0103v1_001_0c89...
   */
  lineItemId?: string;
  /**
   * @remarks
   * The fee type. Indicates the cause of the fee. For example, subscription prepaid fees correspond to the subscription payment made when placing an order, subscription postpaid fees correspond to the postpaid portion of a subscription, and subscription unsubscription fees correspond to refunds. Pay-as-you-go fees for cloud resources are generated based on actual usage within the billing cycle. Adjustment fees, rounding fees, minimum commitment and capping fees, and commission fees correspond to bill adjustments, settlement differences, contract agreements, and platform commissions, respectively.
   * 
   * @example
   * Pay-as-you-go fee for cloud resources
   */
  lineItemType?: string;
  /**
   * @remarks
   * The list price. The list unit price of the commodity, priced according to the price unit specified by ListPriceUnit.
   * 
   * @example
   * 1
   */
  listPrice?: string;
  /**
   * @remarks
   * The price unit. Describes the unit used to price the list price. For example, CNY/instance/hour indicates the list price for running one instance for one hour.
   * 
   * @example
   * CNY/instance/hour
   */
  listPriceUnit?: string;
  /**
   * @remarks
   * <props="china">The payable amount (tax-inclusive): the actual amount payable by the user after enjoying savings plan deductions, discounts, and coupon deductions.
   * 
   * Payable amount = Gross amount (GrossAmount) - Gross amount deducted by the savings plan (SubscriptionDeductGrossAmount) - Discount amount (DiscountAmount) - Coupon deduction amount (CouponDeductionAmount).
   * <props="intl">The payable amount: the actual amount payable by the user after enjoying savings plan deductions, discounts, and coupon deductions. Taxes are listed separately as an independent fee type, so the payable amount in a single bill line is tax-exclusive.
   * 
   * Payable amount = Gross amount (GrossAmount) - Gross amount deducted by the savings plan (SubscriptionDeductGrossAmount) - Discount amount (DiscountAmount) - Coupon deduction amount (CouponDeductionAmount).
   * 
   * @example
   * 0
   */
  payableAmount?: string;
  /**
   * @remarks
   * The product code, used to uniquely identify the Alibaba Cloud product to which the fee belongs.
   * 
   * @example
   * ecs
   */
  productCode?: string;
  /**
   * @remarks
   * The product name, which is the name of the cloud product corresponding to ProductCode in the bill.
   * 
   * @example
   * Elastic Compute Service
   */
  productName?: string;
  /**
   * @remarks
   * The purchase configuration. Describes the configuration adopted when this billing item is billed, such as the selected instance type.
   * 
   * @example
   * Instance type: ecs.g6.xlarge
   */
  purchaseConfiguration?: string;
  /**
   * @remarks
   * The region. For products deployed by region, this indicates the region selected when placing the order.
   * 
   * @example
   * China (Shanghai)
   */
  region?: string;
  /**
   * @remarks
   * The region code. The code of the logical region where the cloud resource is located. For example, the code for Beijing is cn-beijing, and the code for Shanghai is cn-shanghai.
   * 
   * @example
   * cn-shanghai
   */
  regionCode?: string;
  /**
   * @remarks
   * The resource ID. The unique identity that the cloud product or service will allocate during resource allocation for a specific resource, used to locate the actually used resource.
   * 
   * @example
   * i-example001
   */
  resourceId?: string;
  /**
   * @remarks
   * The resource ownership account. The name of the account that actually uses the resource instance, which may be different from the account that purchased the resource.
   * 
   * @example
   * owner@example.com
   */
  resourceOwnerAccount?: string;
  /**
   * @remarks
   * The resource ownership account ID. The identity of the account that actually uses the resource instance. The purchaser and the user can be different accounts.
   * 
   * @example
   * 1234567890123457
   */
  resourceOwnerAccountId?: string;
  /**
   * @remarks
   * The account that purchased the resource. The name of the Alibaba Cloud account used to purchase the resource instance.
   * 
   * @example
   * buyer@example.com
   */
  resourcePurchaseAccount?: string;
  /**
   * @remarks
   * The ID of the account that purchased the resource. Identifies the Alibaba Cloud account that purchased the resource instance.
   * 
   * @example
   * 1234567890123456
   */
  resourcePurchaseAccountId?: string;
  /**
   * @remarks
   * The service entity. The name of the company that provides the cloud product or service. Different products may be provided by different companies.
   * 
   * @example
   * Alibaba Cloud Computing Ltd
   */
  serviceEntity?: string;
  /**
   * @remarks
   * The savings plan deduction amount. The committed amount actually consumed by the savings plan to cover this pay-as-you-go fee, calculated based on the savings plan discount.
   * 
   * @example
   * 2
   */
  subscriptionDeductAmount?: string;
  /**
   * @remarks
   * The gross amount deducted by the savings plan. The amount of pay-as-you-go resource fees covered by the savings plan, converted based on the original list price of the resources.
   * 
   * @example
   * 5
   */
  subscriptionDeductGrossAmount?: string;
  /**
   * @remarks
   * The usage. The actual quantity involved in billing after purchasing or using the cloud product. If usage is deducted by using a resource plan or free quota, the value is the usage before deduction minus the deducted usage.
   * 
   * @example
   * 5
   */
  usage?: string;
  /**
   * @remarks
   * The usage unit, which indicates the unit of measurement used for Usage. For example, when measured by the number of instances, the unit is instance.
   * 
   * @example
   * Instance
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
  /**
   * @remarks
   * The list of consumption bill summary records on the current page. An empty list is returned if no matching records are found within the query scope.
   */
  data?: ListConsumeDetailSummaryResponseBodyData[];
  /**
   * @remarks
   * The maximum number of records per page for this query. The actual number of returned records is determined by the number of elements in Data.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The starting token for the next page. If a non-empty value is returned, pass it to the next request. An empty value indicates that the last page has been reached.
   * 
   * @example
   * eyJwYWdlIjoyfQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID for this API call. You can provide this ID when troubleshooting issues.
   * 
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

