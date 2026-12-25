// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCustomerBasicDetailResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The association date. The value is a millisecond timestamp and is returned only for strong associations.
   * 
   * @example
   * 1727789348000
   */
  associationTime?: number;
  /**
   * @remarks
   * The account association type. Valid values: 1: Cloud association. 2: MaaS association.
   * 
   * @example
   * 1
   */
  businessRelationType?: number;
  /**
   * @remarks
   * The logon name.
   * 
   * @example
   * test_123
   */
  customerAccount?: string;
  /**
   * @remarks
   * The customer classification. Valid values: 1: Domestic channel. 2: Partner customer. 3: Customer associated after public pool open reporting. 4: International customer. 5: Domestic direct sales. 6: Telesales. 7: Other. 8: Public pool.
   * 
   * @example
   * 2
   */
  customerClassification?: string;
  /**
   * @remarks
   * The account ID (customer UID).
   * 
   * @example
   * 123456
   */
  customerPk?: number;
  /**
   * @remarks
   * The transaction mode. Valid values: 1: Domestic agency. 2: Domestic payment delegation. This parameter is returned only for strong associations.
   * 
   * @example
   * 1
   */
  customerRebateType?: number;
  /**
   * @remarks
   * The email address. This parameter is returned only when the association is strong and the account has a value.
   * 
   * @example
   * test****@example.com
   */
  email?: string;
  /**
   * @remarks
   * The global consumption tag. Valid values: Top customer, Key customer, Mid-tier customer, and Other customer. This parameter is returned only for cloud associations.
   * 
   * @example
   * Top customer
   */
  globalConsumptionTag?: string;
  /**
   * @remarks
   * The MaaS consumption tag. Valid values: MaaS key customer and MaaS other customer. This parameter is returned only for MaaS associations.
   * 
   * @example
   * MaaS key customer
   */
  maasConsumptionTag?: string;
  /**
   * @remarks
   * The payment delegation notification status. Valid values: 0: Not pushed. 1: Pending effectiveness. 2: Effective. 3: Voided. This parameter is returned only for cloud associations.
   * 
   * @example
   * 2
   */
  paymentNotificationStatus?: number;
  /**
   * @remarks
   * The secure phone number. This parameter is returned only when the association is strong and the account has a value.
   * 
   * @example
   * 138****0000
   */
  phone?: string;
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
   * The remark. This field is not exposed externally.
   * 
   * @example
   * Key follow-up customer
   */
  remark?: string;
  /**
   * @remarks
   * The report type. Valid values for cloud association: 1: Purely new. 2: Public pool without consumption. 3: Opportunity report. 4: Public pool with consumption. Valid values for MaaS association: 1: Purely new. 2: Existing account customer.
   * 
   * @example
   * 1
   */
  reportType?: number;
  static names(): { [key: string]: string } {
    return {
      associationTime: 'AssociationTime',
      businessRelationType: 'BusinessRelationType',
      customerAccount: 'CustomerAccount',
      customerClassification: 'CustomerClassification',
      customerPk: 'CustomerPk',
      customerRebateType: 'CustomerRebateType',
      email: 'Email',
      globalConsumptionTag: 'GlobalConsumptionTag',
      maasConsumptionTag: 'MaasConsumptionTag',
      paymentNotificationStatus: 'PaymentNotificationStatus',
      phone: 'Phone',
      realName: 'RealName',
      remark: 'Remark',
      reportType: 'ReportType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      associationTime: 'number',
      businessRelationType: 'number',
      customerAccount: 'string',
      customerClassification: 'string',
      customerPk: 'number',
      customerRebateType: 'number',
      email: 'string',
      globalConsumptionTag: 'string',
      maasConsumptionTag: 'string',
      paymentNotificationStatus: 'number',
      phone: 'string',
      realName: 'string',
      remark: 'string',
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

export class GetCustomerBasicDetailResponseBody extends $dara.Model {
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
   * The basic details of the customer.
   */
  data?: GetCustomerBasicDetailResponseBodyData;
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
      data: GetCustomerBasicDetailResponseBodyData,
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

