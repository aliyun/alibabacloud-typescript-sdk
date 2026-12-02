// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCardSmsLinkRequest extends $dara.Model {
  /**
   * @remarks
   * The encoding type of the short link for the card message. Valid values:
   * - 1: mass messaging
   * - 2: personalized messaging
   * 
   * @example
   * 2
   */
  cardCodeType?: number;
  /**
   * @remarks
   * The type of the short link for the card message. Valid values:
   * - 1: standard generated short code
   * - 2: custom generated short code
   * 
   * > If **CardLinkType** is not specified, the default value is the standard generated short code. To generate a custom short code, contact Alibaba Cloud operations personnel for registration.
   * 
   * @example
   * 1
   */
  cardLinkType?: number;
  /**
   * @remarks
   * The code of the card message template. Select an approved card message template code on the [Card Messages > Template Management](https://dysms.console.aliyun.com/domestic/card) page in the console.
   * 
   * This parameter is required.
   * 
   * @example
   * CARD_SMS_****
   */
  cardTemplateCode?: string;
  /**
   * @remarks
   * The dynamic parameters of the card message.
   * 
   * @example
   * [{"customUrl":"https://alibaba.com","dyncParams": "{\"dynamicParamKey\":\"dynamicParamValue\"}"},{"customUrl":"https://alibaba.com","dyncParams": "{\"dynamicParamKey\":\"dynamicParamValue\"}"}]
   */
  cardTemplateParamJson?: string;
  /**
   * @remarks
   * The custom short code. The length must be 4 to 8 characters and can contain only digits and letters.
   * 
   * > This parameter is required when the generation type is custom generated short code.
   * 
   * @example
   * abCde
   */
  customShortCodeJson?: string;
  /**
   * @remarks
   * The short link domain name assigned to the sending account, which must be registered in advance.
   * 
   * > - When **CardLinkType** is set to **2**, the **Domain** parameter is required.
   * > - If the **Domain** parameter is not specified, the system default domain name is used. The length cannot exceed 100 characters.
   * 
   * @example
   * xxx.com
   */
  domain?: string;
  /**
   * @remarks
   * The extended field for the external ID.
   * 
   * @example
   * BC20220608102511660860762****
   */
  outId?: string;
  /**
   * @remarks
   * The mobile phone number, user ID, or internal system identifier.
   * 
   * > - A maximum of 10,000 mobile phone numbers are supported.
   * > - You can also use a custom identifier, which cannot exceed 60 characters in length.
   * > - For OPPO templates, you can apply for a maximum of 10 at a time.
   * 
   * @example
   * [\"1390000****
   * \",\"1370000****
   * \"]
   */
  phoneNumberJson?: string;
  /**
   * @remarks
   * The name of the text message signature.
   * You can view the signature name in the **Signature Name** column on the [Domestic Messages > Signature Management](https://dysms.console.aliyun.com/domestic/text/sign) tab in the console. You can also call the [QuerySmsSignList](https://www.alibabacloud.com/help/en/sms/developer-reference/api-dysmsapi-2017-05-25-querysmssignlist) operation to query the text message signature name.
   * 
   * > The signature must be added and approved. The number of signatures must be the same as the number of mobile phone numbers, and the signatures must correspond to the mobile phone numbers one by one.
   * 
   * This parameter is required.
   * 
   * @example
   * ["Alibaba Cloud", "Alibaba Cloud 2"]
   */
  signNameJson?: string;
  static names(): { [key: string]: string } {
    return {
      cardCodeType: 'CardCodeType',
      cardLinkType: 'CardLinkType',
      cardTemplateCode: 'CardTemplateCode',
      cardTemplateParamJson: 'CardTemplateParamJson',
      customShortCodeJson: 'CustomShortCodeJson',
      domain: 'Domain',
      outId: 'OutId',
      phoneNumberJson: 'PhoneNumberJson',
      signNameJson: 'SignNameJson',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cardCodeType: 'number',
      cardLinkType: 'number',
      cardTemplateCode: 'string',
      cardTemplateParamJson: 'string',
      customShortCodeJson: 'string',
      domain: 'string',
      outId: 'string',
      phoneNumberJson: 'string',
      signNameJson: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

