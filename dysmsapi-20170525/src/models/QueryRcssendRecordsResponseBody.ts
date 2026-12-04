// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryRCSSendRecordsResponseBodyDataList extends $dara.Model {
  /**
   * @remarks
   * The ID of the send receipt, which is the send serial number.
   * 
   * @example
   * 1000000001
   */
  bizId?: number;
  /**
   * @remarks
   * The content of the message.
   * 
   * @example
   * Your verification code is 123456
   */
  content?: string;
  /**
   * @remarks
   * The error code for send exceptions.
   * 
   * @example
   * OK
   */
  errCode?: string;
  /**
   * @remarks
   * The serial number of the fallback SMS product.
   * 
   * @example
   * 1000000002
   */
  fallbackBizId?: string;
  /**
   * @remarks
   * The fallback status. Valid values: NOT_SET, NOT_ENTERED, NO_NEED, SPECIFIC_EXCEPTION, TIMEOUT, SUCCESS, FAILED, and IN_PROGRESS.
   * 
   * @example
   * SUCCESS
   */
  fallbackStatus?: string;
  /**
   * @remarks
   * The type of the fallback SMS product. Valid values: CARD, DIGITAL_SMS, and SMS.
   * 
   * @example
   * SMS
   */
  fallbackType?: string;
  /**
   * @remarks
   * The ID of the 5G message being replied to. This value is NULL for proactively sent messages.
   * 
   * @example
   * 8f3a1c2e-5b7d-4e9a-9c1f-2d3e4f5a6b7c
   */
  inReplyToRcsId?: string;
  /**
   * @remarks
   * The custom serial number passed during sending.
   * 
   * @example
   * out-20261101-001
   */
  outId?: string;
  /**
   * @remarks
   * The mobile phone number.
   * 
   * @example
   * 13500012345
   */
  phoneNumber?: string;
  /**
   * @remarks
   * The globally unique ID of the 5G message.
   * 
   * @example
   * 8f3a1c2e-5b7d-4e9a-9c1f-2d3e4f5a6b7c
   */
  rcsId?: string;
  /**
   * @remarks
   * The number of messages. For text messages, every 210 bytes are counted as one message. For rich media messages, each request is counted as one message regardless of the content size.
   * 
   * @example
   * 90
   */
  rcsSize?: number;
  /**
   * @remarks
   * The code of the template used for the message.
   * 
   * @example
   * SMS_123456789
   */
  rcsTemplateCode?: string;
  /**
   * @remarks
   * The format of the template used for the message. Valid values: PLAIN_TEXT and MULTIMEDIA.
   * 
   * @example
   * PLAIN_TEXT
   */
  rcsTemplateFormat?: string;
  /**
   * @remarks
   * The read status. Valid values: UNKNOWN and READ.
   * 
   * @example
   * READ
   */
  readStatus?: string;
  /**
   * @remarks
   * The time when the message was read.
   * 
   * @example
   * 2026-11-01 10:05:00
   */
  readTime?: string;
  /**
   * @remarks
   * The time when the delivery report was received.
   * 
   * @example
   * 2026-11-01 10:00:10
   */
  reportTime?: string;
  /**
   * @remarks
   * The send status. Valid values: SENDING, SEND_SUCCESS, and SEND_FAILED.
   * 
   * @example
   * SEND_SUCCESS
   */
  sendStatus?: string;
  /**
   * @remarks
   * The time when the message was sent.
   * 
   * @example
   * 2026-11-01 10:00:00
   */
  sendTime?: string;
  /**
   * @remarks
   * The type of the sent message. Valid values: INPUT and REPLY.
   * 
   * @example
   * INPUT
   */
  sendType?: string;
  /**
   * @remarks
   * The message signature.
   * 
   * @example
   * [Test Signature]
   */
  signName?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      content: 'Content',
      errCode: 'ErrCode',
      fallbackBizId: 'FallbackBizId',
      fallbackStatus: 'FallbackStatus',
      fallbackType: 'FallbackType',
      inReplyToRcsId: 'InReplyToRcsId',
      outId: 'OutId',
      phoneNumber: 'PhoneNumber',
      rcsId: 'RcsId',
      rcsSize: 'RcsSize',
      rcsTemplateCode: 'RcsTemplateCode',
      rcsTemplateFormat: 'RcsTemplateFormat',
      readStatus: 'ReadStatus',
      readTime: 'ReadTime',
      reportTime: 'ReportTime',
      sendStatus: 'SendStatus',
      sendTime: 'SendTime',
      sendType: 'SendType',
      signName: 'SignName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'number',
      content: 'string',
      errCode: 'string',
      fallbackBizId: 'string',
      fallbackStatus: 'string',
      fallbackType: 'string',
      inReplyToRcsId: 'string',
      outId: 'string',
      phoneNumber: 'string',
      rcsId: 'string',
      rcsSize: 'number',
      rcsTemplateCode: 'string',
      rcsTemplateFormat: 'string',
      readStatus: 'string',
      readTime: 'string',
      reportTime: 'string',
      sendStatus: 'string',
      sendTime: 'string',
      sendType: 'string',
      signName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryRCSSendRecordsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of records.
   * 
   * @example
   * [
   *       {
   *         "SendTime": "2026-11-25 13:25:00",
   *         "SendStatus": "SEND_FAILED",
   *         "RcsTemplateCode": "SMS_467355424",
   *         "RcsSize": 2,
   *         "RcsTemplateFormat": "PLAIN_TEXT",
   *         "SignName": "[Alibaba Cloud Communications]",
   *         "ErrCode": "MK:0005",
   *         "RcsId": "110000001738186_1530887_TEST_RCS_MT_013",
   *         "FallbackStatus": "IN_PROGRESS",
   *         "ReportTime": "2026-11-25 13:25:20",
   *         "ReadStatus": "UNKNOWN",
   *         "Content": "5G message test-M-failed-falling back to digital SMS",
   *         "SendType": "REPLY",
   *         "PhoneNumber": "13612345678",
   *         "OutId": "TEST_RCS_M_20261125",
   *         "FallbackType": "DIGITAL_SMS",
   *         "BizId": 811720287291026913,
   *         "FallbackBizId": "20261125DIGI0001",
   *         "InReplyToRcsId": "110000001738186_1530887_TEST_RCS_MT_011"
   *       },
   *       {
   *         "SendTime": "2026-11-25 13:05:00",
   *         "ReadTime": "2026-11-25 13:06:00",
   *         "SendStatus": "SEND_SUCCESS",
   *         "RcsTemplateCode": "SMS_467355422",
   *         "RcsSize": 1,
   *         "RcsTemplateFormat": "RCS",
   *         "SignName": "[Journey Ride-hailing]",
   *         "ErrCode": "DELIVERED",
   *         "RcsId": "110000001738186_1530887_TEST_RCS_MT_011",
   *         "FallbackStatus": "NO_NEED",
   *         "ReportTime": "2026-11-25 13:05:20",
   *         "ReadStatus": "READ",
   *         "Content": "5G message test-K-success-no fallback needed-read",
   *         "SendType": "INPUT",
   *         "PhoneNumber": "13800138000",
   *         "OutId": "TEST_RCS_K_20261125",
   *         "BizId": 811720287291026911
   *       }
   *     ]
   */
  list?: QueryRCSSendRecordsResponseBodyDataList[];
  /**
   * @remarks
   * The current page number. Pages start from 1.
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
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 1000
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      list: 'List',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      list: { 'type': 'array', 'itemType': QueryRCSSendRecordsResponseBodyDataList },
      pageNo: 'number',
      pageSize: 'number',
      total: 'number',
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

export class QueryRCSSendRecordsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the access denial. This field is returned only when RAM authentication fails.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The response code.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   * 
   * @example
   * {
   *     "PageNo": 1,
   *     "PageSize": 20,
   *     "Total": 6,
   *     "List": [
   *       {
   *         "SendTime": "2026-11-25 13:25:00",
   *         "SendStatus": "SEND_FAILED",
   *         "RcsTemplateCode": "SMS_467355424",
   *         "RcsSize": 2,
   *         "RcsTemplateFormat": "PLAIN_TEXT",
   *         "SignName": "[Alibaba Cloud Communications]",
   *         "ErrCode": "MK:0005",
   *         "RcsId": "110000001738186_1530887_TEST_RCS_MT_013",
   *         "FallbackStatus": "IN_PROGRESS",
   *         "ReportTime": "2026-11-25 13:25:20",
   *         "ReadStatus": "UNKNOWN",
   *         "Content": "5G message test-M-failed-falling back to digital SMS",
   *         "SendType": "REPLY",
   *         "PhoneNumber": "13612345678",
   *         "OutId": "TEST_RCS_M_20261125",
   *         "FallbackType": "DIGITAL_SMS",
   *         "BizId": 811720287291026913,
   *         "FallbackBizId": "20261125DIGI0001",
   *         "InReplyToRcsId": "110000001738186_1530887_TEST_RCS_MT_011"
   *       },
   *       {
   *         "SendTime": "2026-11-25 13:05:00",
   *         "ReadTime": "2026-11-25 13:06:00",
   *         "SendStatus": "SEND_SUCCESS",
   *         "RcsTemplateCode": "SMS_467355422",
   *         "RcsSize": 1,
   *         "RcsTemplateFormat": "RCS",
   *         "SignName": "[Journey Ride-hailing]",
   *         "ErrCode": "DELIVERED",
   *         "RcsId": "110000001738186_1530887_TEST_RCS_MT_011",
   *         "FallbackStatus": "NO_NEED",
   *         "ReportTime": "2026-11-25 13:05:20",
   *         "ReadStatus": "READ",
   *         "Content": "5G message test-K-success-no fallback needed-read",
   *         "SendType": "INPUT",
   *         "PhoneNumber": "13800138000",
   *         "OutId": "TEST_RCS_K_20261125",
   *         "BizId": 811720287291026911
   *       }
   *     ]
   *   }
   */
  data?: QueryRCSSendRecordsResponseBodyData;
  /**
   * @remarks
   * The response message.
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
   * 7d3f9c2a-1b2c-4d5e-8f90-123456789abc
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      code: 'string',
      data: QueryRCSSendRecordsResponseBodyData,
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

