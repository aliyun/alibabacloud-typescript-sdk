// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryRCSSendRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the sending receipt (business serial number).
   * 
   * @example
   * 1000000001
   */
  bizId?: number;
  /**
   * @remarks
   * The page number. Pages start from 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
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
   * The plaintext mobile phone number of the recipient. Exact match is used.
   * 
   * @example
   * 13900001234
   */
  phoneNumber?: string;
  /**
   * @remarks
   * The unique ID of the 5G message (RcsId). Exact match is used.
   * 
   * @example
   * 8f3a1c2e-5b7d-4e9a-9c1f-2d3e4f5a6b7c
   */
  rcsId?: string;
  /**
   * @remarks
   * The read status. Valid values: UNKNOWN (unknown) and READ (read).
   * 
   * @example
   * READ
   */
  readStatus?: string;
  /**
   * @remarks
   * The sending status. Valid values: SENDING, SEND_SUCCESS, and SEND_FAILED.
   * 
   * @example
   * SEND_SUCCESS
   */
  sendStatus?: string;
  /**
   * @remarks
   * The end time of the sending time range (inclusive). The end time cannot be earlier than the start time. A single request can span a maximum of 31 days.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-11-24 23:59:59
   */
  sendTimeEnd?: string;
  /**
   * @remarks
   * The start time of the sending time range (inclusive). The format is yyyy-MM-dd HH:mm:ss. You can query data from up to six months ago.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-11-01 00:00:00
   */
  sendTimeStart?: string;
  /**
   * @remarks
   * The type of the sent message. Valid values: INPUT (proactive sending) and REPLY (reply message).
   * 
   * @example
   * INPUT
   */
  sendType?: string;
  /**
   * @remarks
   * The name of the signature.
   * 
   * @example
   * [Test Signature]
   */
  signName?: string;
  /**
   * @remarks
   * The code of the 5G template.
   * 
   * @example
   * SMS_123456789
   */
  templateCode?: string;
  /**
   * @remarks
   * The format of the template. Valid values: PLAIN_TEXT (plain text) and RCS (rich media).
   * 
   * @example
   * PLAIN_TEXT
   */
  templateFormat?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      phoneNumber: 'PhoneNumber',
      rcsId: 'RcsId',
      readStatus: 'ReadStatus',
      sendStatus: 'SendStatus',
      sendTimeEnd: 'SendTimeEnd',
      sendTimeStart: 'SendTimeStart',
      sendType: 'SendType',
      signName: 'SignName',
      templateCode: 'TemplateCode',
      templateFormat: 'TemplateFormat',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'number',
      currentPage: 'number',
      pageSize: 'number',
      phoneNumber: 'string',
      rcsId: 'string',
      readStatus: 'string',
      sendStatus: 'string',
      sendTimeEnd: 'string',
      sendTimeStart: 'string',
      sendType: 'string',
      signName: 'string',
      templateCode: 'string',
      templateFormat: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

