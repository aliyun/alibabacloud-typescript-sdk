// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendMessageToGlobeRequest extends $dara.Model {
  /**
   * @remarks
   * The channel ID.
   * 
   * @example
   * 3790
   */
  channelId?: string;
  /**
   * @remarks
   * The sender ID. Sender IDs are supported and can contain only digits and letters. A sender ID that contains letters can be up to 11 characters in length, and a sender ID that contains only digits can be up to 15 characters in length.
   * 
   * @example
   * Alicloud321
   */
  from?: string;
  /**
   * @remarks
   * The content of the text message.
   * 
   * This parameter is required.
   * 
   * @example
   * Hello
   */
  message?: string;
  /**
   * @remarks
   * The task ID. The ID can be up to 255 characters in length. You can obtain the task ID from the TaskId field in the text message receipt.
   * 
   * @example
   * 123****789
   */
  taskId?: string;
  /**
   * @remarks
   * The recipient phone number. Format: `Country code+Phone number`. Example: 8521245567\*\*\*\*.
   * 
   * For more information about country codes, see [Dialing codes](https://www.alibabacloud.com/help/zh/short-message-service/latest/dialing-codes).
   * 
   * > The SendMessageToGlobe operation does not support sending text messages to the Chinese mainland.
   * 
   * This parameter is required.
   * 
   * @example
   * 8521245567****
   */
  to?: string;
  /**
   * @remarks
   * The message type. Valid values:
   * - OTP: verification code message.
   * - NOTIFY: notification message.
   * - MKT: promotional message.
   * 
   * @example
   * NOTIFY
   */
  type?: string;
  /**
   * @remarks
   * The validity period of the text message. Unit: seconds.
   * 
   * @example
   * 600
   */
  validityPeriod?: number;
  static names(): { [key: string]: string } {
    return {
      channelId: 'ChannelId',
      from: 'From',
      message: 'Message',
      taskId: 'TaskId',
      to: 'To',
      type: 'Type',
      validityPeriod: 'ValidityPeriod',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channelId: 'string',
      from: 'string',
      message: 'string',
      taskId: 'string',
      to: 'string',
      type: 'string',
      validityPeriod: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

