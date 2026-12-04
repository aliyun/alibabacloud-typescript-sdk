// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryRCSUpRecordsResponseBodyDataList extends $dara.Model {
  /**
   * @remarks
   * The message content.
   * 
   * @example
   * Hello
   */
  content?: string;
  /**
   * @remarks
   * The ID of the replied 5G message. The value is null for proactively sent messages.
   * 
   * @example
   * 8f3a1c2e-5b7d-4e9a-9c1f-2d3e4f5a6b7c
   */
  inReplyToRcsId?: string;
  /**
   * @remarks
   * The phone number.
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
   * The time when the upstream message is sent from the terminal.
   * 
   * @example
   * 2026-11-01 10:00:10
   */
  sendTime?: string;
  /**
   * @remarks
   * The signature content.
   * 
   * @example
   * [Test signature]
   */
  signName?: string;
  /**
   * @remarks
   * The template code corresponding to the InReplyToRcsId of the upstream record, if applicable.
   * 
   * @example
   * SMS_123456789
   */
  templateCode?: string;
  /**
   * @remarks
   * The upstream type. Valid values: INPUT (user-initiated input), REPLY (quick reply by the user), and ACTION (user click interaction).
   * 
   * @example
   * INPUT
   */
  upType?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      inReplyToRcsId: 'InReplyToRcsId',
      phoneNumber: 'PhoneNumber',
      rcsId: 'RcsId',
      sendTime: 'SendTime',
      signName: 'SignName',
      templateCode: 'TemplateCode',
      upType: 'UpType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      inReplyToRcsId: 'string',
      phoneNumber: 'string',
      rcsId: 'string',
      sendTime: 'string',
      signName: 'string',
      templateCode: 'string',
      upType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QueryRCSUpRecordsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of records.
   * 
   * @example
   * [
   *       {
   *         "PhoneNumber": "13500012345",
   *         "SignName": "[Test signature]",
   *         "TemplateCode": "SMS_123456789",
   *         "SendTime": "2026-11-01 10:00:10",
   *         "UpType": "INPUT",
   *         "Content": "Hello",
   *         "RcsId": "8f3a1c2e-5b7d-4e9a-9c1f-2d3e4f5a6b7c",
   *         "InReplyToRcsId": "8f3a1c2e-5b7d-4e9a-9c1f-2d3e4f5a6b7c"
   *       }
   *     ]
   */
  list?: QueryRCSUpRecordsResponseBodyDataList[];
  /**
   * @remarks
   * The current page number, starting from 1.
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
      list: { 'type': 'array', 'itemType': QueryRCSUpRecordsResponseBodyDataList },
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

export class QueryRCSUpRecordsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The system parameter.
   * 
   * @example
   * NONE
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
   * The response data.
   * 
   * @example
   * {
   *     "PageNo": 1,
   *     "PageSize": 20,
   *     "Total": 1,
   *     "List": [
   *       {
   *         "PhoneNumber": "13500012345",
   *         "SignName": "[Test signature]",
   *         "TemplateCode": "SMS_123456789",
   *         "SendTime": "2026-11-01 10:00:10",
   *         "UpType": "INPUT",
   *         "Content": "Hello",
   *         "RcsId": "8f3a1c2e-5b7d-4e9a-9c1f-2d3e4f5a6b7c",
   *         "InReplyToRcsId": "8f3a1c2e-5b7d-4e9a-9c1f-2d3e4f5a6b7c"
   *       }
   *     ]
   *   }
   */
  data?: QueryRCSUpRecordsResponseBodyData;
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
   * Indicates whether the request is successful.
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
      data: QueryRCSUpRecordsResponseBodyData,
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

