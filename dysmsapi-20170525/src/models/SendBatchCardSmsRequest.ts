// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendBatchCardSmsRequest extends $dara.Model {
  /**
   * @remarks
   * The code of the card message template. On the **Card Message** [Template Management](https://dysms.console.aliyun.com/domestic/card) page in the console, select a card message template code that has **passed the review**.
   * 
   * This parameter is required.
   * 
   * @example
   * CARD_SMS_3**5
   */
  cardTemplateCode?: string;
  /**
   * @remarks
   * The actual values of the variables in the card message template. This parameter is required when the **CardTemplateCode** card message template contains variables.
   * 
   * >If the JSON contains line breaks, process them according to the standard JSON protocol.
   * 
   * @example
   * [{"customurl":"http://www.alibaba.com","dyncParams":"{"a":"hello","b":"world"}"}]
   */
  cardTemplateParamJson?: string;
  /**
   * @remarks
   * The code of the fallback digital message template. This parameter is required when **FallbackType** is set to **DIGITALSMS** for fallback to digital messages.
   * 
   * You can view the digital message template list on the **Domestic Digital Message** [Template Management](https://dysms.console.aliyun.com/domestic/digit) page in the console.
   * >The template must be added and approved.
   * 
   * @example
   * DIGITAL_SMS_23408****
   */
  digitalTemplateCode?: string;
  /**
   * @remarks
   * The actual values of the variables in the digital message template. This parameter is required when the **DigitalTemplateCode** fallback digital message template contains variables.
   * >If the JSON contains line breaks, process them according to the standard JSON protocol.
   * 
   * @example
   * [{"a":1,"b":2},{"a":9,"b":8}]
   */
  digitalTemplateParamJson?: string;
  /**
   * @remarks
   * The fallback type. Valid values:
   * - **SMS**: Falls back to text messages for phone numbers that do not support card messages.
   * - **DIGITALSMS**: Falls back to digital messages for phone numbers that do not support card messages.
   * - **NONE**: No fallback is required.
   * 
   * This parameter is required.
   * 
   * @example
   * SMS
   */
  fallbackType?: string;
  /**
   * @remarks
   * The ID reserved for the caller.
   * 
   * @example
   * 16545681783595370
   */
  outId?: string;
  /**
   * @remarks
   * The phone numbers to receive the messages.
   * 
   * This parameter is required.
   * 
   * @example
   * ["1390000****","1370000****"]
   */
  phoneNumberJson?: string;
  /**
   * @remarks
   * The signature names for the messages.
   * You can call the [QuerySmsSignList](https://help.aliyun.com/document_detail/419282.html) operation to query signatures applied for under the current account, or view the signature list in the [SMS Service console](https://dysms.console.aliyun.com/domestic/text/sign).
   * >The signatures must be added and approved. The number of signatures must be the same as the number of phone numbers, and they must correspond one-to-one.
   * 
   * This parameter is required.
   * 
   * @example
   * ["Alibaba Cloud","Alibaba"]
   */
  signNameJson?: string;
  /**
   * @remarks
   * The code of the fallback text message template. This parameter is required when **FallbackType** is set to **SMS** for fallback to text messages.
   * 
   * You can call the [QuerySmsTemplateList](https://help.aliyun.com/document_detail/419288.html) operation to query templates applied for under the current account, or view the template list in the [SMS Service console](https://dysms.console.aliyun.com/domestic/text/template).
   * >The template must be added and approved.
   * 
   * @example
   * SMS_23425****
   */
  smsTemplateCode?: string;
  /**
   * @remarks
   * The actual values of the variables in the text message template. This parameter is required when the **SmsTemplateCode** fallback text message template contains variables.
   * 
   * >If the JSON contains line breaks, process them according to the standard JSON protocol.
   * 
   * @example
   * [{"a":1,"b":2},{"a":9,"b":8}]
   */
  smsTemplateParamJson?: string;
  /**
   * @remarks
   * The upstream message extension code.
   * 
   * @example
   * [\"6\",\"6\"]
   */
  smsUpExtendCodeJson?: string;
  /**
   * @remarks
   * The code of the custom content template.
   * 
   * The custom content is sent to the terminal in the format of the selected text message template plus the card parsing link. Log on to the [SMS Service console](https://dysms.console.aliyun.com/overview), select **Domestic Messages** or **International/Hong Kong, Macao, and Taiwan Messages**, and view the **Template CODE** on the **Template Management** page.
   * 
   * > - The template must be added and approved. When sending international/Hong Kong, Macao, and Taiwan messages, use the corresponding international message template.
   * > - For example, if the selected text message template content is: You have a message to view, and the card parsing link is: `1*.cn/2**d`, the final delivered content is: `You have a message to view 1*.cn/2**d`. Test and control the character count before sending.
   * 
   * @example
   * SMS_20375****
   */
  templateCode?: string;
  /**
   * @remarks
   * The actual values of the variables in the custom content template. This parameter is required when the **TemplateCode** contains a message template with variables.
   * 
   * > - If the JSON contains line breaks, process them according to the standard JSON protocol.
   * > - The number of template variable values must be the same as the number of phone numbers and signatures, and they must correspond one-to-one. This indicates that the message with the corresponding signature is sent to the specified phone number, and the variables in the message template are replaced with the corresponding values.
   * 
   * @example
   * [{"name":"TemplateParamJson"},{"name":"TemplateParamJson"}]
   */
  templateParamJson?: string;
  static names(): { [key: string]: string } {
    return {
      cardTemplateCode: 'CardTemplateCode',
      cardTemplateParamJson: 'CardTemplateParamJson',
      digitalTemplateCode: 'DigitalTemplateCode',
      digitalTemplateParamJson: 'DigitalTemplateParamJson',
      fallbackType: 'FallbackType',
      outId: 'OutId',
      phoneNumberJson: 'PhoneNumberJson',
      signNameJson: 'SignNameJson',
      smsTemplateCode: 'SmsTemplateCode',
      smsTemplateParamJson: 'SmsTemplateParamJson',
      smsUpExtendCodeJson: 'SmsUpExtendCodeJson',
      templateCode: 'TemplateCode',
      templateParamJson: 'TemplateParamJson',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cardTemplateCode: 'string',
      cardTemplateParamJson: 'string',
      digitalTemplateCode: 'string',
      digitalTemplateParamJson: 'string',
      fallbackType: 'string',
      outId: 'string',
      phoneNumberJson: 'string',
      signNameJson: 'string',
      smsTemplateCode: 'string',
      smsTemplateParamJson: 'string',
      smsUpExtendCodeJson: 'string',
      templateCode: 'string',
      templateParamJson: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

