// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QuerySmsSignListResponseBodySmsSignListReason extends $dara.Model {
  /**
   * @remarks
   * The time when the signature was rejected, in the format of yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2020-06-04 13:35:10
   */
  rejectDate?: string;
  /**
   * @remarks
   * The reason for the rejection.
   * 
   * @example
   * The file cannot prove the authenticity of the information. Upload a new file.
   */
  rejectInfo?: string;
  /**
   * @remarks
   * The remarks for the rejection.
   * 
   * @example
   * The file cannot prove the authenticity of the information. Upload a new file.
   */
  rejectSubInfo?: string;
  static names(): { [key: string]: string } {
    return {
      rejectDate: 'RejectDate',
      rejectInfo: 'RejectInfo',
      rejectSubInfo: 'RejectSubInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      rejectDate: 'string',
      rejectInfo: 'string',
      rejectSubInfo: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QuerySmsSignListResponseBodySmsSignList extends $dara.Model {
  /**
   * @remarks
   * The ID of the APP-ICP filing entity.
   * 
   * @example
   * 1000001***123
   */
  appIcpRecordId?: number;
  /**
   * @remarks
   * The signature approval status. Valid values:
   * 
   * - **AUDIT_STATE_INIT**: Under review.
   * 
   * - **AUDIT_STATE_PASS**: Approved.
   * 
   * - **AUDIT_STATE_NOT_PASS**: Rejected. Check the Reason response parameter for the rejection reason.
   * 
   * - **AUDIT_STATE_CANCEL**: Review canceled.
   * 
   * @example
   * AUDIT_STATE_NOT_PASS
   */
  auditStatus?: string;
  /**
   * @remarks
   * The ID of the authorization letter.
   * 
   * @example
   * 1000********1234
   */
  authorizationLetterId?: number;
  /**
   * @remarks
   * The signature scenario type. Valid values:
   * 
   * - Verification code type.
   * 
   * - General type.
   * 
   * @example
   * Verification code type.
   */
  businessType?: string;
  /**
   * @remarks
   * The date and time when the SMS signature was created, in the format of yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2020-06-04 11:42:17
   */
  createDate?: string;
  /**
   * @remarks
   * The ticket number.
   * 
   * Reviewers use this parameter when querying reviews. Provide this ticket number if you need to expedite the review.
   * 
   * @example
   * 2005098****
   */
  orderId?: string;
  /**
   * @remarks
   * The review remarks.
   * 
   * - If the review status is **Approved** or **Under review**, the Reason parameter displays "No review remarks".
   * 
   * - If the review status is **Rejected**, the Reason parameter displays the specific reason for rejection.
   */
  reason?: QuerySmsSignListResponseBodySmsSignListReason;
  /**
   * @remarks
   * The signature name.
   * 
   * @example
   * Alibaba Cloud.
   */
  signName?: string;
  /**
   * @remarks
   * The ID of the trademark entity.
   * 
   * @example
   * 1000009081***
   */
  trademarkId?: number;
  /**
   * @remarks
   * The review status of the authorization letter. Valid values:
   * - true: Approved.
   * - false: Not approved (includes all statuses other than approved).
   * 
   * @example
   * true
   */
  authorizationLetterAuditPass?: boolean;
  static names(): { [key: string]: string } {
    return {
      appIcpRecordId: 'AppIcpRecordId',
      auditStatus: 'AuditStatus',
      authorizationLetterId: 'AuthorizationLetterId',
      businessType: 'BusinessType',
      createDate: 'CreateDate',
      orderId: 'OrderId',
      reason: 'Reason',
      signName: 'SignName',
      trademarkId: 'TrademarkId',
      authorizationLetterAuditPass: 'authorizationLetterAuditPass',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appIcpRecordId: 'number',
      auditStatus: 'string',
      authorizationLetterId: 'number',
      businessType: 'string',
      createDate: 'string',
      orderId: 'string',
      reason: QuerySmsSignListResponseBodySmsSignListReason,
      signName: 'string',
      trademarkId: 'number',
      authorizationLetterAuditPass: 'boolean',
    };
  }

  validate() {
    if(this.reason && typeof (this.reason as any).validate === 'function') {
      (this.reason as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QuerySmsSignListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request status code. Valid values:
   *  
   * - OK: The request was successful.
   * 
   * - For other error codes, see [Error codes](https://help.aliyun.com/document_detail/101346.html).
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The current page number. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The description of the status code.
   * 
   * @example
   * OK
   */
  message?: string;
  /**
   * @remarks
   * The number of signatures displayed per page. Default value: **10**. Valid values: **1 to 50**.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * F655A8D5-B967-440B-8683-DAD6FF8DE990
   */
  requestId?: string;
  /**
   * @remarks
   * The result list.
   */
  smsSignList?: QuerySmsSignListResponseBodySmsSignList[];
  /**
   * @remarks
   * The total number of signatures.
   * 
   * @example
   * 100
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      currentPage: 'CurrentPage',
      message: 'Message',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      smsSignList: 'SmsSignList',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      currentPage: 'number',
      message: 'string',
      pageSize: 'number',
      requestId: 'string',
      smsSignList: { 'type': 'array', 'itemType': QuerySmsSignListResponseBodySmsSignList },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.smsSignList)) {
      $dara.Model.validateArray(this.smsSignList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

