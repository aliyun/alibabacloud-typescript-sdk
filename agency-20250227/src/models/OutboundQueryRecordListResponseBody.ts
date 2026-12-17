// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OutboundQueryRecordListResponseBodyDataData extends $dara.Model {
  /**
   * @remarks
   * The content of the ASR transcript.
   * 
   * @example
   * The customer expressed a purchase intention recently..
   */
  asrText?: string;
  /**
   * @remarks
   * The display content of the ASR transcript. It is a JSON array string concatenated sentence by sentence according to the speaker, such as ["Partner: xxx", "Customer: yyy"].
   * 
   * @example
   * ["Partner: Hello, is this Example Technology Co., Ltd.?", "Customer: Yes, please go ahead."]
   */
  asrTextShow?: string;
  /**
   * @remarks
   * The duration of the call, in seconds.
   * 
   * @example
   * 340
   */
  callDuration?: number;
  /**
   * @remarks
   * The end time of the call. Format: yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-11-18 10:26:10
   */
  callEndTime?: string;
  /**
   * @remarks
   * The start time of the call. Format: yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-11-18 10:20:30
   */
  callStartTime?: string;
  /**
   * @remarks
   * The call status. Valid values:
   * - 1: Waiting for answer.
   * - 2: Connecting.
   * - 3: Call completed.
   * - 4: No answer.
   * - 5: Rejected.
   * - 6: Call failed.
   * - 7: Canceled by agent.
   * 
   * @example
   * 3
   */
  callStatus?: number;
  /**
   * @remarks
   * The Chinese name of the call status.
   * 
   * @example
   * 通话完成
   */
  callStatusName?: string;
  /**
   * @remarks
   * The name of the caller.
   * 
   * @example
   * Li Si
   */
  callerName?: string;
  /**
   * @remarks
   * The name of the contact. The name is masked by retaining the first character and replacing the remaining characters with asterisks (*).
   * 
   * @example
   * Z*
   */
  contactName?: string;
  /**
   * @remarks
   * The contact phone number. The phone number is masked by retaining only the last four digits.
   * 
   * @example
   * ****8000
   */
  contactPhone?: string;
  /**
   * @remarks
   * The unique identifier of the CTI call.
   * 
   * @example
   * cti-20261118-0001
   */
  ctiId?: string;
  /**
   * @remarks
   * The name of the customer account. The name is masked by retaining only the last four characters.
   * 
   * @example
   * **** Co., Ltd
   */
  customerAccountName?: string;
  /**
   * @remarks
   * The name of the customer.
   * 
   * @example
   * Example Technology Co., Ltd
   */
  customerName?: string;
  /**
   * @remarks
   * The UID of the customer. The UID is masked by retaining only the last four digits.
   * 
   * @example
   * ****7890
   */
  customerUid?: string;
  /**
   * @remarks
   * The time when the record was created. Format: yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-11-18 10:20:30
   */
  gmtCreate?: string;
  /**
   * @remarks
   * Indicates whether an ASR transcript is available.
   */
  hasAsrText?: boolean;
  /**
   * @remarks
   * Indicates whether a recording is available.
   */
  hasRecording?: boolean;
  /**
   * @remarks
   * The name of the lead.
   * 
   * @example
   * Cloud server purchase intention, database upgrade requirement
   */
  leadName?: string;
  /**
   * @remarks
   * The signed URL for recording playback. The URL is valid for 2 hours.
   * 
   * @example
   * https://oss.example.com/record/cti-20261118-0001.wav?sign=xxx
   */
  recordingUrl?: string;
  /**
   * @remarks
   * The summary of the call.
   * 
   * @example
   * The customer has an intention to purchase cloud servers and agreed to further communicate next week
   */
  summary?: string;
  static names(): { [key: string]: string } {
    return {
      asrText: 'AsrText',
      asrTextShow: 'AsrTextShow',
      callDuration: 'CallDuration',
      callEndTime: 'CallEndTime',
      callStartTime: 'CallStartTime',
      callStatus: 'CallStatus',
      callStatusName: 'CallStatusName',
      callerName: 'CallerName',
      contactName: 'ContactName',
      contactPhone: 'ContactPhone',
      ctiId: 'CtiId',
      customerAccountName: 'CustomerAccountName',
      customerName: 'CustomerName',
      customerUid: 'CustomerUid',
      gmtCreate: 'GmtCreate',
      hasAsrText: 'HasAsrText',
      hasRecording: 'HasRecording',
      leadName: 'LeadName',
      recordingUrl: 'RecordingUrl',
      summary: 'Summary',
    };
  }

  static types(): { [key: string]: any } {
    return {
      asrText: 'string',
      asrTextShow: 'string',
      callDuration: 'number',
      callEndTime: 'string',
      callStartTime: 'string',
      callStatus: 'number',
      callStatusName: 'string',
      callerName: 'string',
      contactName: 'string',
      contactPhone: 'string',
      ctiId: 'string',
      customerAccountName: 'string',
      customerName: 'string',
      customerUid: 'string',
      gmtCreate: 'string',
      hasAsrText: 'boolean',
      hasRecording: 'boolean',
      leadName: 'string',
      recordingUrl: 'string',
      summary: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OutboundQueryRecordListResponseBodyDataPageInfo extends $dara.Model {
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 50
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      page: 'Page',
      pageSize: 'PageSize',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      page: 'number',
      pageSize: 'number',
      total: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OutboundQueryRecordListResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The detailed information about access denial returned when the RAM user does not have the required permissions in the POP API response.
   * 
   * @example
   * {}
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The return code. A value of 200 indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The list of outbound call records.
   */
  data?: OutboundQueryRecordListResponseBodyDataData[];
  /**
   * @remarks
   * The HTTP status code used in the response of the POP API.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The message. This is a compatibility field.
   * 
   * @example
   * SUCCESS
   */
  message?: string;
  /**
   * @remarks
   * The message.
   * 
   * @example
   * SUCCESS
   */
  msg?: string;
  /**
   * @remarks
   * The pagination information compatible with the legacy fenxiao-service API.
   */
  pageInfo?: OutboundQueryRecordListResponseBodyDataPageInfo;
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNo?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 50
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A1B2C3D4-0006
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      msg: 'Msg',
      pageInfo: 'PageInfo',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      code: 'string',
      data: { 'type': 'array', 'itemType': OutboundQueryRecordListResponseBodyDataData },
      httpStatusCode: 'number',
      message: 'string',
      msg: 'string',
      pageInfo: OutboundQueryRecordListResponseBodyDataPageInfo,
      pageNo: 'number',
      pageSize: 'number',
      requestId: 'string',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OutboundQueryRecordListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed information about access denial returned when the RAM user does not have the required permissions in the POP API response.
   * 
   * @example
   * {}
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The return code. A value of 200 indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The paginated result of outbound call records.
   */
  data?: OutboundQueryRecordListResponseBodyData;
  /**
   * @remarks
   * The HTTP status code used in the response of the POP API.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The message. This is a compatibility field.
   * 
   * @example
   * SUCCESS
   */
  message?: string;
  /**
   * @remarks
   * The message.
   * 
   * @example
   * SUCCESS
   */
  msg?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A1B2C3D4-0006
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
      data: OutboundQueryRecordListResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      msg: 'string',
      requestId: 'string',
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

