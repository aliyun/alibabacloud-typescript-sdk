// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateRCSTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The message signature name.
   * 
   * - Text template: You can specify multiple signatures. Separate multiple signatures with commas (,).
   * 
   * - Rich media template: You can specify only one signature.
   * 
   * This parameter is required.
   * 
   * @example
   * Alibaba Cloud 1,Alibaba Cloud 2
   */
  relatedSignNames?: string;
  /**
   * @remarks
   * The template content.
   * 
   * - For a plain text template, the value is a string.
   * 
   * - For a rich media template, the value is in JSON format or the full variable mode ${Content}. The rich media JSON structure includes a Cards array and a Layout object. For more information, see the TemplateContent rich media template JSON structure below.
   * 
   * This parameter is required.
   * 
   * @example
   * Dear user ${username}, your account ${account} has reached the daily sending limit today
   */
  templateContent?: string;
  /**
   * @remarks
   * The templatetype. Valid values:
   * 
   * - **PLAIN_TEXT**: plain text template.
   * - **RICH_MEDIA**: rich media template.
   * 
   * This parameter is required.
   * 
   * @example
   * RICH_MEDIA
   */
  templateFormat?: string;
  /**
   * @remarks
   * The floating menu in JSON format. You must pass the complete floating menu JSON with suggestions as the root field, such as {"suggestions":[...]}. For the specific structure and field constraints, see the TemplateMenu floating menu syntax description in the supplementary description of request parameters.
   * 
   * - The full variable mode is supported. That is, TemplateMenu is set to ${param_key}. The variable type must be MENU_ANY, and the variable must exclusively occupy the entire value of TemplateMenu. Concatenation is not allowed.
   * - The embedded menu Cards[].CardMenu within a card also supports the MENU_ANY full variable.
   * 
   * @example
   * {"suggestions":[{"action":{"dialerAction":{"dialPhoneNumber":{"phoneNumber":"+8617928222350"}},"displayText":"Call a phone number","postback":{"data":"set_by_chatbot_open_dialer"}}}]}
   */
  templateMenu?: string;
  /**
   * @remarks
   * The template name.
   * 
   * This parameter is required.
   * 
   * @example
   * SMS threshold alert template
   */
  templateName?: string;
  /**
   * @remarks
   * The template variable rules in JSON format. The rules must correspond one-to-one with the variables in the template content. The format is {"Variable name 1":"Variable type 1","Variable name 2":"Variable type 2"}. Valid values for the variable type:
   * 
   * - **ANY**: any text variable. Used for Card.Title, Card.Description, or plain text template content. It can be concatenated with constants or other variables.
   * - **MEDIA**: asset code variable. It must exclusively occupy the entire value of the MediaCode field and cannot be concatenated. The value is the asset code (assetCode).
   * - **MENU_ANY**: floating menu full variable. It must exclusively occupy the entire value of TemplateMenu or CardMenu within a card. For example, if TemplateMenu is set to ${menu}, it cannot be concatenated. You must pass the complete menu JSON when sending the message.
   * - **RCS_ANY**: rich media full variable. It must exclusively occupy the entire TemplateContent. That is, TemplateContent is set to ${Content} and cannot be concatenated.
   * 
   * @example
   * {"title":"ANY","mediaCode":"MEDIA","menu":"MENU_ANY"}
   */
  templateRule?: string;
  /**
   * @remarks
   * The message type. Valid values:
   * 
   * - **0**: verification code.
   * - **1**: notification message.
   * - **2**: promotional message.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  templateType?: number;
  static names(): { [key: string]: string } {
    return {
      relatedSignNames: 'RelatedSignNames',
      templateContent: 'TemplateContent',
      templateFormat: 'TemplateFormat',
      templateMenu: 'TemplateMenu',
      templateName: 'TemplateName',
      templateRule: 'TemplateRule',
      templateType: 'TemplateType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      relatedSignNames: 'string',
      templateContent: 'string',
      templateFormat: 'string',
      templateMenu: 'string',
      templateName: 'string',
      templateRule: 'string',
      templateType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

