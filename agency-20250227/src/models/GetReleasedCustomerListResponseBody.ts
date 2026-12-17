// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetReleasedCustomerListResponseBodyDataList extends $dara.Model {
  /**
   * @remarks
   * The actual release time. The value is a millisecond timestamp.
   * 
   * @example
   * 1741008566000
   */
  actualReleaseDate?: number;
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
   * The association time. The value is a millisecond timestamp.
   * 
   * @example
   * 1727789348000
   */
  associationTime?: number;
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
   * The cash balance of the account. The value is a string with two decimal places.
   * 
   * @example
   * 1000.00
   */
  cashBalance?: string;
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
   * The customer classification at the time of release. Valid values:
   * - 1: Domestic channel.
   * - 2: Partner customer.
   * - 3: Customer associated after public pool open registration.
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
   * The account ID.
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
   * The snapshot of the follow-up employee accounts. Multiple accounts are separated by commas.
   * 
   * @example
   * 12345678,87654321
   */
  followUpAccountNames?: string;
  /**
   * @remarks
   * The payment delegation notification status. This parameter is empty for MaaS associations. Valid values:
   * - 0: Not pushed.
   * - 1: Pending effectiveness.
   * - 2: Effective.
   * - 3: Voided.
   * 
   * @example
   * 2
   */
  paymentNotificationStatus?: number;
  /**
   * @remarks
   * The pending invoice amount. The value is a string with two decimal places.
   * 
   * @example
   * 1000.00
   */
  pendingInvoiceAmount?: string;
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
      actualReleaseDate: 'ActualReleaseDate',
      actualReleaseReason: 'ActualReleaseReason',
      associationTime: 'AssociationTime',
      businessRelationType: 'BusinessRelationType',
      cashBalance: 'CashBalance',
      customerAccount: 'CustomerAccount',
      customerClassification: 'CustomerClassification',
      customerPk: 'CustomerPk',
      customerRebateType: 'CustomerRebateType',
      followUpAccountNames: 'FollowUpAccountNames',
      paymentNotificationStatus: 'PaymentNotificationStatus',
      pendingInvoiceAmount: 'PendingInvoiceAmount',
      realName: 'RealName',
      reportType: 'ReportType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actualReleaseDate: 'number',
      actualReleaseReason: 'number',
      associationTime: 'number',
      businessRelationType: 'number',
      cashBalance: 'string',
      customerAccount: 'string',
      customerClassification: 'string',
      customerPk: 'number',
      customerRebateType: 'number',
      followUpAccountNames: 'string',
      paymentNotificationStatus: 'number',
      pendingInvoiceAmount: 'string',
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

export class GetReleasedCustomerListResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of records.
   */
  list?: GetReleasedCustomerListResponseBodyDataList[];
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNum?: number;
  /**
   * @remarks
   * The number of records per page.
   * 
   * @example
   * 50
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 100
   */
  total?: number;
  /**
   * @remarks
   * The total number of pages.
   * 
   * @example
   * 2
   */
  totalPages?: number;
  static names(): { [key: string]: string } {
    return {
      list: 'List',
      pageNum: 'PageNum',
      pageSize: 'PageSize',
      total: 'Total',
      totalPages: 'TotalPages',
    };
  }

  static types(): { [key: string]: any } {
    return {
      list: { 'type': 'array', 'itemType': GetReleasedCustomerListResponseBodyDataList },
      pageNum: 'number',
      pageSize: 'number',
      total: 'number',
      totalPages: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.list)) {
      $dara.Model.validateArray(this.list);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetReleasedCustomerListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the RAM permission denial.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The result code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The paginated data.
   */
  data?: GetReleasedCustomerListResponseBodyData;
  /**
   * @remarks
   * The HTTP status code. This parameter is returned when permission verification fails.
   * 
   * @example
   * 400
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The result message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 2103a30617045934095083027d88c5
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      code: 'string',
      data: GetReleasedCustomerListResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

