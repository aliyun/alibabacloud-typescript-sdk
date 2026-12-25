// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCustomerListResponseBodyDataList extends $dara.Model {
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
   * For customers with both associations, two rows with the same UID may be returned.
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
   * The consumption amount in the current month. The value is a string with two decimal places. This parameter is empty for non-cloud associations.
   * 
   * @example
   * 1000.00
   */
  currentMonthConsumptionAmount?: string;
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
   * - 3: Customer associated after public pool open reporting.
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
   * The accounts of the staff members who follow up with the customer. Multiple accounts are separated by commas.
   * 
   * @example
   * 12345678,87654321
   */
  followUpAccountNames?: string;
  /**
   * @remarks
   * The global consumption tag. Valid values: top customer, key customer, mid-tier customer, and other customer. This parameter is empty for non-cloud associations.
   * 
   * @example
   * 头部客户
   */
  globalConsumptionTag?: string;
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
   * The MaaS consumption tag. Valid values: MaaS key customer and MaaS other customer. This parameter has a value only for MaaS associations.
   * 
   * @example
   * MaaS重点客户
   */
  maasConsumptionTag?: string;
  /**
   * @remarks
   * The pool type. Valid values:
   * - 1: Dynamic pool. Occupies a quota slot for the job. If the consumption target is met within 30 days after the partner and the customer associate, the customer is transferred to the locked pool and the quota slot is released.
   * - 2: Locked pool. Has no quota limit. If the consumption target is not met for 60 consecutive days, the system will dissociate the customer through Automatic deactivation.
   * 
   * @example
   * 1
   */
  maasLibraryType?: number;
  /**
   * @remarks
   * The payment-on-behalf notification status. Valid values:
   * - 0: Not pushed.
   * - 1: Pending to take effect.
   * - 2: In effect.
   * - 3: Voided.
   * This parameter is empty for MaaS associations.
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
   * The planned release time. The value is a millisecond timestamp.
   * 
   * @example
   * 1741008566000
   */
  planReleaseDate?: number;
  /**
   * @remarks
   * The reason for the planned release. Valid values:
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
   * The consumption amount in the previous month. The value is a string with two decimal places. This parameter is empty for non-cloud associations.
   * 
   * @example
   * 1000.00
   */
  previousMonthConsumptionAmount?: string;
  /**
   * @remarks
   * The real name used for identity verification.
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
   * For MaaS associations, valid values are:
   * - 1: Purely new.
   * - 2: Existing account customer.
   * 
   * @example
   * 1
   */
  reportType?: number;
  static names(): { [key: string]: string } {
    return {
      associationTime: 'AssociationTime',
      businessRelationType: 'BusinessRelationType',
      cashBalance: 'CashBalance',
      currentMonthConsumptionAmount: 'CurrentMonthConsumptionAmount',
      customerAccount: 'CustomerAccount',
      customerClassification: 'CustomerClassification',
      customerPk: 'CustomerPk',
      customerRebateType: 'CustomerRebateType',
      followUpAccountNames: 'FollowUpAccountNames',
      globalConsumptionTag: 'GlobalConsumptionTag',
      isNewCustomer: 'IsNewCustomer',
      maasConsumptionTag: 'MaasConsumptionTag',
      maasLibraryType: 'MaasLibraryType',
      paymentNotificationStatus: 'PaymentNotificationStatus',
      pendingInvoiceAmount: 'PendingInvoiceAmount',
      planReleaseDate: 'PlanReleaseDate',
      planReleaseReason: 'PlanReleaseReason',
      previousMonthConsumptionAmount: 'PreviousMonthConsumptionAmount',
      realName: 'RealName',
      reportType: 'ReportType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      associationTime: 'number',
      businessRelationType: 'number',
      cashBalance: 'string',
      currentMonthConsumptionAmount: 'string',
      customerAccount: 'string',
      customerClassification: 'string',
      customerPk: 'number',
      customerRebateType: 'number',
      followUpAccountNames: 'string',
      globalConsumptionTag: 'string',
      isNewCustomer: 'number',
      maasConsumptionTag: 'string',
      maasLibraryType: 'number',
      paymentNotificationStatus: 'number',
      pendingInvoiceAmount: 'string',
      planReleaseDate: 'number',
      planReleaseReason: 'number',
      previousMonthConsumptionAmount: 'string',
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

export class GetCustomerListResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of records.
   */
  list?: GetCustomerListResponseBodyDataList[];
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
   * 10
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
   * 10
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
      list: { 'type': 'array', 'itemType': GetCustomerListResponseBodyDataList },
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

export class GetCustomerListResponseBody extends $dara.Model {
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
  data?: GetCustomerListResponseBodyData;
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
      data: GetCustomerListResponseBodyData,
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

