// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class IntelligenceProcessRecordsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The outbound call summary.
   * 
   * @example
   * {"Conversation script":"Opening greeting, stating partner identity, and ending with an apology","Customer interest":{"Interest":"None","Explicitly rejected":"No"},"Cloud resource status":"Not mentioned","Contact information":{"Provided":"No","Contact information":"None"},"Next action":{"Mentioned":"No","Follow-up measures":"None"}}
   */
  callSummary?: string;
  /**
   * @remarks
   * The feedback information.
   * 
   * @example
   * Interested. The customer has placed an order
   */
  feedbackInfo?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-05-07 10:27:46
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The reason for no interest.
   */
  noIntentionReason?: string;
  /**
   * @remarks
   * The operator.
   * - If the operation is performed by the Alibaba Cloud account, the value is the UID of the Alibaba Cloud account.
   * - If the operation is performed by an employee account, the value is the UID of the employee account.
   * 
   * @example
   * 1928456199615678
   */
  operatorEmpId?: string;
  /**
   * @remarks
   * The name of the operator.
   * - If the operation is performed by the Alibaba Cloud account, the value is the logon name of the Alibaba Cloud account.
   * - If the operation is performed by an employee account, the value is the logon name of the employee account.
   * 
   * @example
   * finance@cathay-ins.com.cn
   */
  operatorName?: string;
  /**
   * @remarks
   * The record type. Valid values:
   * - create: Creation.
   * - update: Update.
   * 
   * @example
   * create
   */
  recordType?: string;
  /**
   * @remarks
   * The status after the change.
   * 
   * @example
   * 2
   */
  statusAfter?: number;
  /**
   * @remarks
   * The status before the change.
   * 
   * @example
   * 1
   */
  statusBefore?: number;
  static names(): { [key: string]: string } {
    return {
      callSummary: 'CallSummary',
      feedbackInfo: 'FeedbackInfo',
      gmtCreate: 'GmtCreate',
      noIntentionReason: 'NoIntentionReason',
      operatorEmpId: 'OperatorEmpId',
      operatorName: 'OperatorName',
      recordType: 'RecordType',
      statusAfter: 'StatusAfter',
      statusBefore: 'StatusBefore',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callSummary: 'string',
      feedbackInfo: 'string',
      gmtCreate: 'string',
      noIntentionReason: 'string',
      operatorEmpId: 'string',
      operatorName: 'string',
      recordType: 'string',
      statusAfter: 'number',
      statusBefore: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class IntelligenceProcessRecordsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed access denial information returned when the RAM user lacks permissions.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   * 
   * @example
   * []
   */
  data?: IntelligenceProcessRecordsResponseBodyData[];
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The message.
   * 
   * @example
   * SUCCESS
   */
  message?: string;
  msg?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 019F449A-85D2-5943-B7E1-B963D236BC09
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      msg: 'Msg',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      code: 'string',
      data: { 'type': 'array', 'itemType': IntelligenceProcessRecordsResponseBodyData },
      httpStatusCode: 'number',
      message: 'string',
      msg: 'string',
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

