// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SmsConversionRequest extends $dara.Model {
  /**
   * @remarks
   * The timestamp when the message was delivered to the recipient. The value must be a UNIX timestamp in milliseconds.
   * 
   * - If you do not specify this parameter, the current timestamp is used by default.
   * 
   * - If you specify this parameter, the timestamp must be later than the time when the message was sent and earlier than the current timestamp.
   * 
   * @example
   * 1349055900000
   */
  conversionTime?: number;
  /**
   * @remarks
   * Specifies whether the user replied to the message you sent. Set this parameter to true if the user replied to the message. Otherwise, set this parameter to false.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  delivered?: boolean;
  /**
   * @remarks
   * The message ID.
   * 
   * @example
   * 1008030300****
   */
  messageId?: string;
  /**
   * @remarks
   * The phone number of the recipient. The number must be in the format of country code + phone number. For more information about country codes, see [Country codes](https://help.aliyun.com/document_detail/158400.html).
   * 
   * @example
   * 8521245567****
   */
  to?: string;
  static names(): { [key: string]: string } {
    return {
      conversionTime: 'ConversionTime',
      delivered: 'Delivered',
      messageId: 'MessageId',
      to: 'To',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conversionTime: 'number',
      delivered: 'boolean',
      messageId: 'string',
      to: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

