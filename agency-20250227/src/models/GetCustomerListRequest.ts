// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCustomerListRequest extends $dara.Model {
  /**
   * @remarks
   * The account association type. Valid values:
   * - 3: Cloud association only.
   * - 4: MaaS association only.
   * - 5: Dual association.
   * 
   * @example
   * 3
   */
  businessRelationType?: number;
  /**
   * @remarks
   * The maximum cash balance of the account.
   * 
   * @example
   * 1000
   */
  cashBalanceMax?: number;
  /**
   * @remarks
   * The minimum cash balance of the account.
   * 
   * @example
   * 0
   */
  cashBalanceMin?: number;
  /**
   * @remarks
   * The customer account.
   * 
   * @example
   * test_123
   */
  customerAccount?: string;
  /**
   * @remarks
   * The customer classification. This is mainly used to determine partner performance and commission calculations. Valid values:
   * - 1: Domestic channel.
   * - 2: Partner customer.
   * - 3: Customer associated after public pool open report.
   * - 4: International customer.
   * - 5: Domestic direct sales.
   * - 6: Telesales.
   * - 7: Other.
   * - 8: Public pool.
   * 
   * @example
   * 2
   */
  customerClassification?: string;
  /**
   * @remarks
   * The account ID of the customer.
   * 
   * @example
   * 123456
   */
  customerPk?: number;
  /**
   * @remarks
   * The transaction mode. Valid values:
   * - 1: Domestic agency.
   * - 2: Domestic payment on behalf.
   * 
   * @example
   * 1
   */
  customerRebateType?: number;
  /**
   * @remarks
   * The global consumption tags. Multiple values are supported. Pass the Chinese tags. Valid values: 头部客户, 重点客户, 腰部客户, and 其他客户.
   */
  globalConsumptionTag?: string[];
  /**
   * @remarks
   * Specifies whether the customer is a new customer. Valid values:
   * - 0: Not a new customer.
   * - 1: New customer.
   * 
   * @example
   * 1
   */
  isNewCustomer?: number;
  /**
   * @remarks
   * The MaaS consumption tags. Multiple values are supported. Pass the Chinese tags. Valid values: MaaS重点 and MaaS其他.
   */
  maasConsumptionTag?: string[];
  /**
   * @remarks
   * The library to which you associate the MaaS customer. Valid values:
   * - 1: Dynamic library. Occupies a capacity slot for job personnel. If the consumption reaches the standard within 30 days after you associate the customer, the customer is transferred to the locked library and the capacity slot is released.
   * - 2: Locked library. Has no capacity limit. If the consumption fails to reach the standard for 60 consecutive days, the customer is automatically dissociated.
   * 
   * @example
   * 1
   */
  maasLibraryType?: number;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNum?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 10. Maximum value: 20.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The notification status for payment on behalf. Valid values:
   * - 0: Not pushed.
   * - 1: Pending to take effect.
   * - 2: In effect.
   * - 3: Voided.
   * 
   * @example
   * 2
   */
  paymentNotificationStatus?: number;
  /**
   * @remarks
   * The maximum pending invoice amount.
   * 
   * @example
   * 1000
   */
  pendingInvoiceAmountMax?: number;
  /**
   * @remarks
   * The minimum pending invoice amount.
   * 
   * @example
   * 0
   */
  pendingInvoiceAmountMin?: number;
  /**
   * @remarks
   * The end time of the planned release. The value is a millisecond timestamp.
   * 
   * @example
   * 1741008566000
   */
  planReleaseDateEnd?: number;
  /**
   * @remarks
   * The start time of the planned release. The value is a millisecond timestamp and cannot be later than the end time.
   * 
   * @example
   * 1727789348000
   */
  planReleaseDateStart?: number;
  /**
   * @remarks
   * The planned release reason. Valid values:
   * - 2: No consumption for 60 days.
   * - 3: No consumption in the last 12 months.
   * - 4: No consumption for 90 days.
   * - 5: Consumption did not reach 10,000 CNY within 12 months of association.
   * - 6: Distribution relationship unbound through a ticket.
   * - 7: Customer account closed.
   * - 10: MaaS association consumption did not reach the standard within 30 days.
   * - 11: MaaS association consumption did not reach the standard within 60 days.
   * 
   * @example
   * 2
   */
  planReleaseReason?: number;
  /**
   * @remarks
   * The real-name authentication name.
   * 
   * @example
   * John Doe
   */
  realName?: string;
  /**
   * @remarks
   * The report type. Valid values:
   * - 1: Purely new.
   * - 2: Public pool without consumption.
   * - 3: Opportunity report.
   * - 4: Public pool with consumption.
   * For MaaS associations, the valid values are:
   * - 1: Purely new.
   * - 2: Existing account customer.
   * 
   * @example
   * 1
   */
  reportType?: number;
  static names(): { [key: string]: string } {
    return {
      businessRelationType: 'BusinessRelationType',
      cashBalanceMax: 'CashBalanceMax',
      cashBalanceMin: 'CashBalanceMin',
      customerAccount: 'CustomerAccount',
      customerClassification: 'CustomerClassification',
      customerPk: 'CustomerPk',
      customerRebateType: 'CustomerRebateType',
      globalConsumptionTag: 'GlobalConsumptionTag',
      isNewCustomer: 'IsNewCustomer',
      maasConsumptionTag: 'MaasConsumptionTag',
      maasLibraryType: 'MaasLibraryType',
      pageNum: 'PageNum',
      pageSize: 'PageSize',
      paymentNotificationStatus: 'PaymentNotificationStatus',
      pendingInvoiceAmountMax: 'PendingInvoiceAmountMax',
      pendingInvoiceAmountMin: 'PendingInvoiceAmountMin',
      planReleaseDateEnd: 'PlanReleaseDateEnd',
      planReleaseDateStart: 'PlanReleaseDateStart',
      planReleaseReason: 'PlanReleaseReason',
      realName: 'RealName',
      reportType: 'ReportType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessRelationType: 'number',
      cashBalanceMax: 'number',
      cashBalanceMin: 'number',
      customerAccount: 'string',
      customerClassification: 'string',
      customerPk: 'number',
      customerRebateType: 'number',
      globalConsumptionTag: { 'type': 'array', 'itemType': 'string' },
      isNewCustomer: 'number',
      maasConsumptionTag: { 'type': 'array', 'itemType': 'string' },
      maasLibraryType: 'number',
      pageNum: 'number',
      pageSize: 'number',
      paymentNotificationStatus: 'number',
      pendingInvoiceAmountMax: 'number',
      pendingInvoiceAmountMin: 'number',
      planReleaseDateEnd: 'number',
      planReleaseDateStart: 'number',
      planReleaseReason: 'number',
      realName: 'string',
      reportType: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.globalConsumptionTag)) {
      $dara.Model.validateArray(this.globalConsumptionTag);
    }
    if(Array.isArray(this.maasConsumptionTag)) {
      $dara.Model.validateArray(this.maasConsumptionTag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

