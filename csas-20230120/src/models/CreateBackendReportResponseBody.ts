// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateBackendReportResponseBodyItemsTarget extends $dara.Model {
  /**
   * @remarks
   * The SASE user ID.
   * 
   * @example
   * su_1b91e674235a25e4117faf5c36a8ad4e69a14303247fb7d9f2046ce8b372****
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateBackendReportResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The approval instance ID generated after successful creation. Not returned if the creation fails.
   * 
   * @example
   * approval-6b5188a28634****
   */
  approvalId?: string;
  /**
   * @remarks
   * The error code returned when the creation of the current combination fails. Not returned if the creation is successful.
   * 
   * @example
   * TargetNotFound
   */
  code?: string;
  /**
   * @remarks
   * The effective status of the report. Returns Enabled when the creation is successful, indicating that the report is valid.
   * 
   * @example
   * Enabled
   */
  effectStatus?: string;
  /**
   * @remarks
   * The error message returned when the creation of the current combination fails. Not returned if the creation is successful.
   * 
   * @example
   * target user is not found
   */
  message?: string;
  /**
   * @remarks
   * The report object corresponding to the current combination. The fields vary based on the PolicyType.
   * 
   * @example
   * [{"ApplicationId":"pa-application-92b60359213a****"}]
   */
  reportObject?: any;
  /**
   * @remarks
   * The report type. Fixed to BackendReport when the creation is successful, indicating a backend report.
   * 
   * @example
   * BackendReport
   */
  reportType?: string;
  /**
   * @remarks
   * The approval status. Returns Approved when the creation is successful, indicating that the request is approved.
   * 
   * @example
   * Approved
   */
  status?: string;
  /**
   * @remarks
   * Indicates whether the current combination is successfully created.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The reported user corresponding to the current combination.
   */
  target?: CreateBackendReportResponseBodyItemsTarget;
  static names(): { [key: string]: string } {
    return {
      approvalId: 'ApprovalId',
      code: 'Code',
      effectStatus: 'EffectStatus',
      message: 'Message',
      reportObject: 'ReportObject',
      reportType: 'ReportType',
      status: 'Status',
      success: 'Success',
      target: 'Target',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approvalId: 'string',
      code: 'string',
      effectStatus: 'string',
      message: 'string',
      reportObject: 'any',
      reportType: 'string',
      status: 'string',
      success: 'boolean',
      target: CreateBackendReportResponseBodyItemsTarget,
    };
  }

  validate() {
    if(this.target && typeof (this.target as any).validate === 'function') {
      (this.target as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateBackendReportResponseBody extends $dara.Model {
  /**
   * @remarks
   * The number of failed combinations.
   * 
   * @example
   * 0
   */
  failedCount?: number;
  /**
   * @remarks
   * The processing results of each user × report object combination. If some combinations fail, the operation still returns the results of all combinations.
   */
  items?: CreateBackendReportResponseBodyItems[];
  /**
   * @remarks
   * The number of deduplicated report objects.
   * 
   * @example
   * 1
   */
  objectCount?: number;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * D6707286-A50E-57B1-B2CF-EFAC59E8****
   */
  requestId?: string;
  /**
   * @remarks
   * The number of successfully created combinations.
   * 
   * @example
   * 1
   */
  successCount?: number;
  /**
   * @remarks
   * The number of deduplicated reported users.
   * 
   * @example
   * 1
   */
  targetCount?: number;
  /**
   * @remarks
   * The total number of expanded user × report object combinations.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      failedCount: 'FailedCount',
      items: 'Items',
      objectCount: 'ObjectCount',
      requestId: 'RequestId',
      successCount: 'SuccessCount',
      targetCount: 'TargetCount',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failedCount: 'number',
      items: { 'type': 'array', 'itemType': CreateBackendReportResponseBodyItems },
      objectCount: 'number',
      requestId: 'string',
      successCount: 'number',
      targetCount: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

