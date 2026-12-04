// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryRCSUpRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * The page number, starting from 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The unique ID of the replied 5G message. This field may not be present for upstream messages.
   * 
   * @example
   * 8f3a1c2e-5b7d-4e9a-9c1f-2d3e4f5a6b7c
   */
  inReplyToRcsId?: string;
  /**
   * @remarks
   * The number of entries per page. Valid values: 1 to 50.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The phone number. Exact match is supported.
   * 
   * @example
   * 13900001234
   */
  phoneNumber?: string;
  /**
   * @remarks
   * The end time of the time range during which upstream messages are sent. The time range is a closed interval. The end time cannot be earlier than the start time. The maximum time span for a single request is 31 days.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-11-24 23:59:59
   */
  sendTimeEnd?: string;
  /**
   * @remarks
   * The start time of the time range during which upstream messages are sent. The time range is a closed interval. Specify the time in the yyyy-MM-dd HH:mm:ss format. You can query records from up to six months ago.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-11-01 00:00:00
   */
  sendTimeStart?: string;
  /**
   * @remarks
   * The chatbot signature.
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
      currentPage: 'CurrentPage',
      inReplyToRcsId: 'InReplyToRcsId',
      pageSize: 'PageSize',
      phoneNumber: 'PhoneNumber',
      sendTimeEnd: 'SendTimeEnd',
      sendTimeStart: 'SendTimeStart',
      signName: 'SignName',
      templateCode: 'TemplateCode',
      upType: 'UpType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      inReplyToRcsId: 'string',
      pageSize: 'number',
      phoneNumber: 'string',
      sendTimeEnd: 'string',
      sendTimeStart: 'string',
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

