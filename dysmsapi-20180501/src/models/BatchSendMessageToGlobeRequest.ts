// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchSendMessageToGlobeRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the text message channel.
   * 
   * @example
   * sms-djnfjn344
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
   * The message content.
   * 
   * This parameter is required.
   * 
   * @example
   * [\"message to 931520581****\",\"message to 931530581****\",\"message to 931540581****\",\"message to 931550581****\"]
   */
  message?: string;
  /**
   * @remarks
   * The task ID. The value can be up to 255 characters in length. You can obtain the task ID from the TaskId field in the text message receipt.
   * 
   * @example
   * 123789****
   */
  taskId?: string;
  /**
   * @remarks
   * The recipient number. The number format is: country code + phone number.
   * 
   * For more information about country codes, see [Dialing codes](https://www.alibabacloud.com/help/zh/short-message-service/latest/dialing-codes).
   * 
   * This parameter is required.
   * 
   * @example
   * [\"931520581****\",\"931530581****\",\"931540581****\",\"931550581****\"]
   */
  to?: string;
  /**
   * @remarks
   * The message type. Valid values:
   * 
   * - **NOTIFY**: notification message.
   * 
   * - **MKT**: promotional message.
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

