// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendMessageWithTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The channel ID.
   * 
   * @example
   * 5739
   */
  channelId?: string;
  /**
   * @remarks
   * The sender identifier. Specify the name of the text message signature. You can log on to the [Short Message Service console](https://sms-intl.console.aliyun.com/overview), choose **Send to Chinese Mainland** > **Signatures**, and view the signature name in the signature list.
   * 
   * This parameter is required.
   * 
   * @example
   * Alicloud321
   */
  from?: string;
  /**
   * @remarks
   * The extension code for upstream text messages.
   * 
   * @example
   * 90999
   */
  smsUpExtendCode?: string;
  /**
   * @remarks
   * The code of the text message template. You can log on to the [Short Message Service console](https://sms-intl.console.aliyun.com/overview), choose **Send to Chinese Mainland** > **Message Templates**, and view the template code in the template list.
   * 
   * This parameter is required.
   * 
   * @example
   * SMS_****
   */
  templateCode?: string;
  /**
   * @remarks
   * The actual values of the variables in the text message template. This parameter is required if the template contains variables.
   * 
   * @example
   * {"code":"1234","product":"ytx"}
   */
  templateParam?: string;
  /**
   * @remarks
   * The phone number of the recipient. Format: country code + phone number. Example: 861503871\*\*\*\*.
   * 
   * For more information about country codes, see [Dialing codes](https://www.alibabacloud.com/help/zh/short-message-service/latest/dialing-codes).
   * 
   * This parameter is required.
   * 
   * @example
   * 861503871****
   */
  to?: string;
  /**
   * @remarks
   * The validity period of the text message.
   * 
   * @example
   * 1
   */
  validityPeriod?: number;
  static names(): { [key: string]: string } {
    return {
      channelId: 'ChannelId',
      from: 'From',
      smsUpExtendCode: 'SmsUpExtendCode',
      templateCode: 'TemplateCode',
      templateParam: 'TemplateParam',
      to: 'To',
      validityPeriod: 'ValidityPeriod',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channelId: 'string',
      from: 'string',
      smsUpExtendCode: 'string',
      templateCode: 'string',
      templateParam: 'string',
      to: 'string',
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

