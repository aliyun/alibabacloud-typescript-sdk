// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateChatappTemplateShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to allow Facebook to automatically change the category of the template to improve the approval rate. This parameter is valid only when TemplateType is set to WHATSAPP.
   * 
   * @example
   * false
   */
  allowCategoryChange?: boolean;
  /**
   * @remarks
   * The template category.
   * <details>
   * <summary>Valid values for WHATSAPP</summary>
   *  
   * - AUTHENTICATION
   * 
   * > The body must contain a verificationCode variable.
   * - UTILITY
   * - MARKETING
   * 
   * </details>
   * <details>
   * <summary>Valid values for VIBER</summary>
   *  
   * - AUTHENTICATION
   * 
   * > The body must contain a pin variable.
   * - UTILITY
   * - MARKETING
   * 
   * </details>
   * 
   * This parameter is required.
   * 
   * @example
   * MARKETING
   */
  category?: string;
  /**
   * @remarks
   * Specifies whether to pause sending the template when a utility template is changed to a marketing template.
   * 
   * @example
   * true
   */
  categoryChangePaused?: boolean;
  /**
   * @remarks
   * The template content.
   * 
   * This parameter is required.
   */
  componentsShrink?: string;
  /**
   * @remarks
   * The SpaceId of the ISV sub-customer or the instance ID of the direct customer.
   * 
   * @example
   * cams-jd***
   */
  custSpaceId?: string;
  /**
   * @remarks
   * The WabaId of the ISV customer. This parameter will be deprecated. Use CustSpaceId instead.
   * 
   * @example
   * 9393***
   * 
   * @deprecated
   */
  custWabaId?: string;
  /**
   * @remarks
   * The variables in key-value format.
   * 
   * @example
   * {}
   */
  exampleShrink?: string;
  /**
   * @remarks
   * The ISV verification code used to verify whether the RAM user is authorized by the ISV.
   * 
   * @example
   * idk***
   * 
   * @deprecated
   */
  isvCode?: string;
  /**
   * @remarks
   * The language.
   * 
   * This parameter is required.
   * 
   * @example
   * en
   */
  language?: string;
  /**
   * @remarks
   * The validity period of the template message sent in WhatsApp.
   * > Valid values:
   * > - AUTHENTICATION: 30 to 900
   * > - UTILITY: 30 to 43200
   * > - MARKETING: 43200 to 2592000
   * 
   * @example
   * 62
   */
  messageSendTtlSeconds?: number;
  /**
   * @remarks
   * The template name.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * productSetId
   * 
   * @example
   * 9928**
   */
  productSetId?: string;
  /**
   * @remarks
   * The templatetype.
   * 
   * This parameter is required.
   * 
   * @example
   * WHATSAPP
   */
  templateType?: string;
  static names(): { [key: string]: string } {
    return {
      allowCategoryChange: 'AllowCategoryChange',
      category: 'Category',
      categoryChangePaused: 'CategoryChangePaused',
      componentsShrink: 'Components',
      custSpaceId: 'CustSpaceId',
      custWabaId: 'CustWabaId',
      exampleShrink: 'Example',
      isvCode: 'IsvCode',
      language: 'Language',
      messageSendTtlSeconds: 'MessageSendTtlSeconds',
      name: 'Name',
      productSetId: 'ProductSetId',
      templateType: 'TemplateType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowCategoryChange: 'boolean',
      category: 'string',
      categoryChangePaused: 'boolean',
      componentsShrink: 'string',
      custSpaceId: 'string',
      custWabaId: 'string',
      exampleShrink: 'string',
      isvCode: 'string',
      language: 'string',
      messageSendTtlSeconds: 'number',
      name: 'string',
      productSetId: 'string',
      templateType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

