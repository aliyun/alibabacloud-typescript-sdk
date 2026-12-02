// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SendCardSmsRequestCardObjects extends $dara.Model {
  /**
   * @remarks
   * The redirect URL when rendering fails.
   * 
   * @example
   * https://alibaba.com
   */
  customUrl?: string;
  /**
   * @remarks
   * The dynamic parameters. Dynamic parameter variables do not require ${}.
   * 
   * @example
   * {"param3":"John3","param1":"John","param2":"John2"}
   */
  dyncParams?: string;
  /**
   * @remarks
   * The phone number that receives the card short message.
   * 
   * @example
   * 1390000****
   */
  mobile?: string;
  static names(): { [key: string]: string } {
    return {
      customUrl: 'customUrl',
      dyncParams: 'dyncParams',
      mobile: 'mobile',
    };
  }

  static types(): { [key: string]: any } {
    return {
      customUrl: 'string',
      dyncParams: 'string',
      mobile: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SendCardSmsRequest extends $dara.Model {
  /**
   * @remarks
   * The card short message objects.
   * 
   * This parameter is required.
   * 
   * @example
   * SendCardSms
   */
  cardObjects?: SendCardSmsRequestCardObjects[];
  /**
   * @remarks
   * The card short message template code. Select an approved card short message template code on the [Template management](https://dysms.console.aliyun.com/domestic/card) page under **Card SMS** in the console.
   * 
   * This parameter is required.
   * 
   * @example
   * CARD_SMS_70
   */
  cardTemplateCode?: string;
  /**
   * @remarks
   * The template code for the fallback digital short message. This parameter is required when **FallbackType** is set to **DIGITALSMS** for falling back to a digital short message.
   * 
   * You can view the digital short message template list on the [Template management](https://dysms.console.aliyun.com/domestic/digit) page under **Digital SMS** in the console.
   * 
   * >The template must have been added and passed the review.
   * 
   * @example
   * DIGITAL_SMS_31359****
   */
  digitalTemplateCode?: string;
  /**
   * @remarks
   * The actual values of the template variables in the fallback digital short message template. This parameter is required when the digital short message template specified by **DigitalTemplateCode** contains variables.
   * 
   * >If the JSON string needs to contain line breaks, follow the standard JSON protocol.
   * 
   * @example
   * {"msg","xxxd"}
   */
  digitalTemplateParam?: string;
  /**
   * @remarks
   * The fallback type. Valid values:
   * - **SMS**: falls back to a text short message for phone numbers that do not support card short messages.
   * - **DIGITALSMS**: falls back to a digital short message for phone numbers that do not support card short messages.
   * - **NONE**: no fallback.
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
   * 38d76c9b-4a9a-4c89-afae-61fd8e0e****
   */
  outId?: string;
  /**
   * @remarks
   * The SMS signature name. You can call the [QuerySmsSignList](https://help.aliyun.com/document_detail/419282.html) operation to query the signatures that are created for the current account or view the signature list in the [SMS console](https://dysms.console.aliyun.com/domestic/text/sign).
   * >The signature must have passed the review.
   * 
   * This parameter is required.
   * 
   * @example
   * China Telecom.
   */
  signName?: string;
  /**
   * @remarks
   * The template code for the fallback text short message. This parameter is required when **FallbackType** is set to **SMS** for falling back to a text short message.
   * 
   * You can call the [QuerySmsTemplateList](https://help.aliyun.com/document_detail/419288.html) operation to query the templates that are created for the current account or view the template list in the [SMS console](https://dysms.console.aliyun.com/domestic/text/template).
   * >The template must have been added and passed the review.
   * 
   * @example
   * SMS_48068****
   */
  smsTemplateCode?: string;
  /**
   * @remarks
   * The actual values of the template variables in the fallback text short message template. This parameter is required when the text short message template specified by **SmsTemplateCode** contains variables.
   * 
   * >If the JSON string needs to contain line breaks, follow the standard JSON protocol.
   * 
   * @example
   * {"jifen":"points"}
   */
  smsTemplateParam?: string;
  /**
   * @remarks
   * The uplink short message extension code. Uplink short messages are messages sent to a telecommunications service provider to subscribe to a service, complete a query, or handle a business. Uplink short messages are charged based on the standard SMS rates of the carrier.
   * >Ignore this field if you do not have the preceding requirements.
   * 
   * @example
   * 1
   */
  smsUpExtendCode?: string;
  /**
   * @remarks
   * The template code for custom message content.
   * 
   * Custom content is delivered to the terminal in the format of the selected text short message template plus the card parsing link. Log on to the [SMS console](https://dysms.console.aliyun.com/overview), select **Domestic Messages** or **International/Hong Kong, Macao, and Taiwan Messages**, and view the **Template CODE** on the **Template Management** tab.
   * 
   * > - The template code must have been added and passed the review. When sending international/Hong Kong, Macao, and Taiwan messages, use the corresponding international/Hong Kong, Macao, and Taiwan SMS template.
   * > - Example: If the selected text short message template content is "You have a message to check" and the card parsing link is `1*.cn/2**d`, the final delivered content is `You have a message to check 1*.cn/2**d`. Test and control the character count before sending.
   * 
   * @example
   * SMS_2322****
   */
  templateCode?: string;
  /**
   * @remarks
   * The actual values of the template variables in the custom message content template. This parameter is required when the SMS template specified by **TemplateCode** contains variables.
   * 
   * >If the JSON string needs to contain line breaks, follow the standard JSON protocol.
   * 
   * @example
   * {
   *       "code": "1111"
   * }
   */
  templateParam?: string;
  static names(): { [key: string]: string } {
    return {
      cardObjects: 'CardObjects',
      cardTemplateCode: 'CardTemplateCode',
      digitalTemplateCode: 'DigitalTemplateCode',
      digitalTemplateParam: 'DigitalTemplateParam',
      fallbackType: 'FallbackType',
      outId: 'OutId',
      signName: 'SignName',
      smsTemplateCode: 'SmsTemplateCode',
      smsTemplateParam: 'SmsTemplateParam',
      smsUpExtendCode: 'SmsUpExtendCode',
      templateCode: 'TemplateCode',
      templateParam: 'TemplateParam',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cardObjects: { 'type': 'array', 'itemType': SendCardSmsRequestCardObjects },
      cardTemplateCode: 'string',
      digitalTemplateCode: 'string',
      digitalTemplateParam: 'string',
      fallbackType: 'string',
      outId: 'string',
      signName: 'string',
      smsTemplateCode: 'string',
      smsTemplateParam: 'string',
      smsUpExtendCode: 'string',
      templateCode: 'string',
      templateParam: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.cardObjects)) {
      $dara.Model.validateArray(this.cardObjects);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

