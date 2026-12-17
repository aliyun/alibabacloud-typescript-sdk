// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCustomerReportListResponseBodyDataList extends $dara.Model {
  /**
   * @remarks
   * The application type. Valid values:
   * - 1: Customer registration.
   * - 2: Multi-account association.
   * - 3: QR code registration.
   * 
   * @example
   * 1
   */
  applyType?: number;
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
   * - 3: Cloud and MaaS association.
   * 
   * @example
   * 1
   */
  businessRelationType?: number;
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
   * The account ID.
   * 
   * @example
   * 123456
   */
  customerPk?: number;
  /**
   * @remarks
   * The phone number used for filing.
   * 
   * @example
   * 138****0000
   */
  phone?: string;
  /**
   * @remarks
   * The name used for real-name verification.
   * 
   * @example
   * Zhang San
   */
  realName?: string;
  /**
   * @remarks
   * The ID of the filing record.
   * 
   * @example
   * 10001
   */
  recordId?: number;
  /**
   * @remarks
   * The registration time. The value is a millisecond timestamp.
   * 
   * @example
   * 1727789348000
   */
  registrationTime?: number;
  /**
   * @remarks
   * The expiration time of the filing. The value is a millisecond timestamp. This parameter is empty for associated records.
   * 
   * @example
   * 1741008566000
   */
  reportInvalidTime?: number;
  /**
   * @remarks
   * The name of the registration.
   * 
   * @example
   * Zhang San customer registration
   */
  reportName?: string;
  /**
   * @remarks
   * The registration status. Valid values:
   * - 1: Applied.
   * - 2: Invalidated.
   * - 3: Associated.
   * - 4: Registered.
   * 
   * @example
   * 1
   */
  reportStatus?: number;
  /**
   * @remarks
   * The filing time. The value is a millisecond timestamp.
   * 
   * @example
   * 1727789348000
   */
  reportTime?: number;
  /**
   * @remarks
   * The registration type. Valid values:
   * - 1: Purely new (for cloud association or MaaS association).
   * - 2: Public pool without consumption (for cloud association) or customer with an existing account (for MaaS association).
   * - 3: Public pool with consumption (for cloud association).
   * 
   * @example
   * 1
   */
  sceneType?: number;
  /**
   * @remarks
   * The account of the submitter. This is the logon name of the Alibaba Cloud account or the RAM user account.
   * 
   * @example
   * test_123
   */
  submittedByAccount?: string;
  /**
   * @remarks
   * The name of the submitter. This is the name of the RAM user. This parameter is empty if the submission is made by using the partner\"s Alibaba Cloud account.
   * 
   * @example
   * Zhang San
   */
  submittedByName?: string;
  static names(): { [key: string]: string } {
    return {
      applyType: 'ApplyType',
      associationTime: 'AssociationTime',
      businessRelationType: 'BusinessRelationType',
      customerAccount: 'CustomerAccount',
      customerPk: 'CustomerPk',
      phone: 'Phone',
      realName: 'RealName',
      recordId: 'RecordId',
      registrationTime: 'RegistrationTime',
      reportInvalidTime: 'ReportInvalidTime',
      reportName: 'ReportName',
      reportStatus: 'ReportStatus',
      reportTime: 'ReportTime',
      sceneType: 'SceneType',
      submittedByAccount: 'SubmittedByAccount',
      submittedByName: 'SubmittedByName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applyType: 'number',
      associationTime: 'number',
      businessRelationType: 'number',
      customerAccount: 'string',
      customerPk: 'number',
      phone: 'string',
      realName: 'string',
      recordId: 'number',
      registrationTime: 'number',
      reportInvalidTime: 'number',
      reportName: 'string',
      reportStatus: 'number',
      reportTime: 'number',
      sceneType: 'number',
      submittedByAccount: 'string',
      submittedByName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCustomerReportListResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of records.
   */
  list?: GetCustomerReportListResponseBodyDataList[];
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
      list: { 'type': 'array', 'itemType': GetCustomerReportListResponseBodyDataList },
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

export class GetCustomerReportListResponseBody extends $dara.Model {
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
  data?: GetCustomerReportListResponseBodyData;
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
      data: GetCustomerReportListResponseBodyData,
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

