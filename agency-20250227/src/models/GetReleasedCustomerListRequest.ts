// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetReleasedCustomerListRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the actual release. The value is a millisecond timestamp.
   * 
   * @example
   * 1741008566000
   */
  actualReleaseDateEnd?: number;
  /**
   * @remarks
   * The start time of the actual release. The value is a millisecond timestamp and cannot be later than the end time.
   * 
   * @example
   * 1727789348000
   */
  actualReleaseDateStart?: number;
  /**
   * @remarks
   * The actual release reason. Valid values:
   * - 2: No consumption in 60 days.
   * - 3: No consumption in the last 12 months.
   * - 4: No consumption in 90 days.
   * - 5: Consumption did not reach 10,000 CNY within 12 months after association.
   * - 6: Distribution relationship unbound through a ticket.
   * - 7: Customer account closed.
   * - 10: MaaS association consumption did not meet the standard within 30 days.
   * - 11: MaaS association consumption did not meet the standard within 60 days.
   * 
   * @example
   * 2
   */
  actualReleaseReason?: number;
  /**
   * @remarks
   * The account association type. Valid values:
   * - 1: Cloud association.
   * - 2: MaaS association.
   * 
   * @example
   * 1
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
   * The customer classification. Valid values:
   * - 1: Domestic channel.
   * - 2: Partner customer.
   * - 3: Associated customer after public pool open report.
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
   * The account ID, which is the customer UID.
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
   * The number of entries per page. Default value: 50. Maximum value: 100.
   * 
   * This parameter is required.
   * 
   * @example
   * 50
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
   * The real-name verification name.
   * 
   * @example
   * Zhang San
   */
  realName?: string;
  /**
   * @remarks
   * The report type. Valid values:
   * - 1: Purely new customer.
   * - 2: Public pool without consumption.
   * - 3: Opportunity report.
   * - 4: Public pool with consumption.
   * For MaaS associations, valid values are 1 (Purely new customer) and 2 (Existing account customer).
   * 
   * @example
   * 1
   */
  reportType?: number;
  static names(): { [key: string]: string } {
    return {
      actualReleaseDateEnd: 'ActualReleaseDateEnd',
      actualReleaseDateStart: 'ActualReleaseDateStart',
      actualReleaseReason: 'ActualReleaseReason',
      businessRelationType: 'BusinessRelationType',
      cashBalanceMax: 'CashBalanceMax',
      cashBalanceMin: 'CashBalanceMin',
      customerAccount: 'CustomerAccount',
      customerClassification: 'CustomerClassification',
      customerPk: 'CustomerPk',
      customerRebateType: 'CustomerRebateType',
      pageNum: 'PageNum',
      pageSize: 'PageSize',
      paymentNotificationStatus: 'PaymentNotificationStatus',
      pendingInvoiceAmountMax: 'PendingInvoiceAmountMax',
      pendingInvoiceAmountMin: 'PendingInvoiceAmountMin',
      realName: 'RealName',
      reportType: 'ReportType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actualReleaseDateEnd: 'number',
      actualReleaseDateStart: 'number',
      actualReleaseReason: 'number',
      businessRelationType: 'number',
      cashBalanceMax: 'number',
      cashBalanceMin: 'number',
      customerAccount: 'string',
      customerClassification: 'string',
      customerPk: 'number',
      customerRebateType: 'number',
      pageNum: 'number',
      pageSize: 'number',
      paymentNotificationStatus: 'number',
      pendingInvoiceAmountMax: 'number',
      pendingInvoiceAmountMin: 'number',
      realName: 'string',
      reportType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

