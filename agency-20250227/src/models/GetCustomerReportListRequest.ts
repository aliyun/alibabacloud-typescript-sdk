// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCustomerReportListRequest extends $dara.Model {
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
   * The account ID (customer UID).
   * 
   * @example
   * 123456
   */
  customerPk?: number;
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
   * The end time of the registration invalidation. The value is a millisecond timestamp.
   * 
   * @example
   * 1741008566000
   */
  reportInvalidTimeEnd?: number;
  /**
   * @remarks
   * The start time of the registration invalidation. The value is a millisecond timestamp and cannot be later than the end time.
   * 
   * @example
   * 1727789348000
   */
  reportInvalidTimeStart?: number;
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
   * The end time of the registration. The value is a millisecond timestamp.
   * 
   * @example
   * 1741008566000
   */
  reportTimeEnd?: number;
  /**
   * @remarks
   * The start time of the registration. The value is a millisecond timestamp and cannot be later than the end time.
   * 
   * @example
   * 1727789348000
   */
  reportTimeStart?: number;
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
   * The account of the submitter. Exact match is supported.
   * 
   * @example
   * test_123
   */
  submittedByAccount?: string;
  /**
   * @remarks
   * The name of the submitter. Fuzzy match is supported.
   * 
   * @example
   * Zhang San
   */
  submittedByName?: string;
  static names(): { [key: string]: string } {
    return {
      applyType: 'ApplyType',
      businessRelationType: 'BusinessRelationType',
      customerAccount: 'CustomerAccount',
      customerPk: 'CustomerPk',
      pageNum: 'PageNum',
      pageSize: 'PageSize',
      reportInvalidTimeEnd: 'ReportInvalidTimeEnd',
      reportInvalidTimeStart: 'ReportInvalidTimeStart',
      reportName: 'ReportName',
      reportStatus: 'ReportStatus',
      reportTimeEnd: 'ReportTimeEnd',
      reportTimeStart: 'ReportTimeStart',
      sceneType: 'SceneType',
      submittedByAccount: 'SubmittedByAccount',
      submittedByName: 'SubmittedByName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applyType: 'number',
      businessRelationType: 'number',
      customerAccount: 'string',
      customerPk: 'number',
      pageNum: 'number',
      pageSize: 'number',
      reportInvalidTimeEnd: 'number',
      reportInvalidTimeStart: 'number',
      reportName: 'string',
      reportStatus: 'number',
      reportTimeEnd: 'number',
      reportTimeStart: 'number',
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

