// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class LeadsProcessRecordsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The outbound call summary.
   * 
   * @example
   * {"Communication script":"Opening greeting, stating partner identity and ending with an apology","Customer intention":{"Intention":"None","Explicitly refused":"No"},"Cloud resource status":"Not mentioned","Contact information":{"Provided":"No","Contact information":"None"},"Next steps":{"Mentioned":"No","Follow-up measures":"None"}}
   */
  callSummary?: string;
  /**
   * @remarks
   * The feedback information.
   * 
   * @example
   * Contacted the customer and obtained the contact information. The customer scenario is an office scenario. A customer visit will be arranged later
   */
  feedbackInfo?: string;
  /**
   * @remarks
   * The creation time. The value is a millisecond timestamp.
   * 
   * @example
   * 1765937045000
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The status after the change.
   * 
   * @example
   * 2
   */
  leadsStatusAfter?: number;
  /**
   * @remarks
   * The status before the change.
   * 
   * @example
   * 1
   */
  leadsStatusBefore?: number;
  /**
   * @remarks
   * The reason for no intention. This field is filled when the status is 3. Valid values:
   * - refuse: The customer explicitly refused to be contacted.
   * - competitor: The customer is already using a competitor\"s product.
   * - closed: The customer\"s business is closed.
   * - unreachable: The customer is unreachable.
   * - other: Other reasons.
   * 
   * @example
   * refuse
   */
  noIntentionReason?: string;
  /**
   * @remarks
   * The name of the operator.
   * - If the operation is performed by the Alibaba Cloud account, the value is the UID of the Alibaba Cloud account.
   * - If the operation is performed by a RAM user, the value is the UID of the RAM user.
   * 
   * @example
   * finance@cathay-ins.com.cn
   */
  operatorName?: string;
  /**
   * @remarks
   * The record type. Valid values:
   * - create: The lead is created.
   * - change: The status is changed.
   * - update: The feedback information is updated.
   * 
   * @example
   * create
   */
  recordType?: string;
  static names(): { [key: string]: string } {
    return {
      callSummary: 'CallSummary',
      feedbackInfo: 'FeedbackInfo',
      gmtCreate: 'GmtCreate',
      leadsStatusAfter: 'LeadsStatusAfter',
      leadsStatusBefore: 'LeadsStatusBefore',
      noIntentionReason: 'NoIntentionReason',
      operatorName: 'OperatorName',
      recordType: 'RecordType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callSummary: 'string',
      feedbackInfo: 'string',
      gmtCreate: 'number',
      leadsStatusAfter: 'number',
      leadsStatusBefore: 'number',
      noIntentionReason: 'string',
      operatorName: 'string',
      recordType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class LeadsProcessRecordsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the access denial when the RAM user does not have the required permissions.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The status code of the response. A value of 200 indicates success.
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
  data?: LeadsProcessRecordsResponseBodyData[];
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
   * Success
   */
  message?: string;
  msg?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9C14ADFE-DF0A-54D4-8BD5-45D0839246B4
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
      data: { 'type': 'array', 'itemType': LeadsProcessRecordsResponseBodyData },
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

