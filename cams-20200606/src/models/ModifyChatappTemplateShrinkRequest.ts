// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyChatappTemplateShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The category of the template when you modify a Viber template. This parameter is invalid when you modify a WhatsApp template.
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
   * The list of message template components.
   * 
   * > When Category is set to AUTHENTICATION, Components cannot contain nodes with Type set to HEADER. If Type is set to BODY or FOOTER, the Text content is left empty and automatically generated.
   * 
   * This parameter is required.
   */
  componentsShrink?: string;
  /**
   * @remarks
   * The SpaceId of the ISV sub-customer or the instanceId of the direct customer.
   * 
   * @example
   * cams-did***
   */
  custSpaceId?: string;
  /**
   * @remarks
   * The WabaId of the ISV customer. This parameter is deprecated. Use CustSpaceId instead.
   * 
   * @example
   * 939***
   */
  custWabaId?: string;
  /**
   * @remarks
   * The variables in a key-value structure.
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
   * 9393***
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
   * The time-to-live (TTL) for sending template messages in WhatsApp. Valid values:
   * - AUTHENTICATION: 30 to 900.
   * - UTILITY: 30 to 43200.
   * - MARKETING: 43200 to 2592000.
   * 
   * @example
   * 120
   */
  messageSendTtlSeconds?: number;
  /**
   * @remarks
   * productSetId
   * 
   * @example
   * 939***
   */
  productSetId?: string;
  /**
   * @remarks
   * The code of the message template.
   * 
   * @example
   * 93938**
   */
  templateCode?: string;
  /**
   * @remarks
   * The name of the template.
   * 
   * @example
   * test_name
   */
  templateName?: string;
  /**
   * @remarks
   * The templatetype to be modified. Valid values:
   * - WHATSAPP
   * - VIBER
   * Default value: WHATSAPP.
   * 
   * @example
   * WHATSAPP
   */
  templateType?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      categoryChangePaused: 'CategoryChangePaused',
      componentsShrink: 'Components',
      custSpaceId: 'CustSpaceId',
      custWabaId: 'CustWabaId',
      exampleShrink: 'Example',
      isvCode: 'IsvCode',
      language: 'Language',
      messageSendTtlSeconds: 'MessageSendTtlSeconds',
      productSetId: 'ProductSetId',
      templateCode: 'TemplateCode',
      templateName: 'TemplateName',
      templateType: 'TemplateType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      categoryChangePaused: 'boolean',
      componentsShrink: 'string',
      custSpaceId: 'string',
      custWabaId: 'string',
      exampleShrink: 'string',
      isvCode: 'string',
      language: 'string',
      messageSendTtlSeconds: 'number',
      productSetId: 'string',
      templateCode: 'string',
      templateName: 'string',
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

