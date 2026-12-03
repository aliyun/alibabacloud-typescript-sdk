// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateChatappTemplateRequestComponentsButtonsSupportedApps extends $dara.Model {
  /**
   * @remarks
   * The package name of the application invoked by WhatsApp. This parameter is valid for WhatsApp templates where the category is Authentication and the button type is ONE_TAP or ZERO_TAP.
   * 
   * @example
   * com.aliyun.pack.***
   */
  packageName?: string;
  /**
   * @remarks
   * The signature hash value of the application invoked by WhatsApp. This parameter is valid for WhatsApp templates where the category is Authentication and the button type is ONE_TAP or ZERO_TAP.
   * 
   * @example
   * 293882
   */
  signatureHash?: string;
  static names(): { [key: string]: string } {
    return {
      packageName: 'PackageName',
      signatureHash: 'SignatureHash',
    };
  }

  static types(): { [key: string]: any } {
    return {
      packageName: 'string',
      signatureHash: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateChatappTemplateRequestComponentsButtons extends $dara.Model {
  /**
   * @remarks
   * The button text for the WhatsApp autofill operation. This parameter is required for WhatsApp templates where the category is Authentication and the button type is ONE_TAP.
   * 
   * @example
   * Autofill
   */
  autofillText?: string;
  /**
   * @remarks
   * The coupon code.
   * 
   * @example
   * 23838jdjdj
   */
  couponCode?: string;
  /**
   * @remarks
   * The flow data event type. Valid values: NAVIGATE and DATA_EXCHANGE.
   * 
   * @example
   * NAVIGATE
   */
  flowAction?: string;
  /**
   * @remarks
   * Flow id
   * 
   * @example
   * 28383872***
   */
  flowId?: string;
  /**
   * @remarks
   * Specifies whether the button is a marketing opt-out button. If a customer clicks this button and send control operations are configured on the Chat App Message Service platform, subsequent marketing messages are not sent to the customer. This parameter is valid only for WhatsApp templates where the category is Marketing and the button type is QUICK_REPLY.
   * 
   * @example
   * true
   */
  isOptOut?: boolean;
  /**
   * @remarks
   * The navigation screen. This parameter is required when FlowAction is set to NAVIGATE.
   * 
   * @example
   * SIGN_UP
   */
  navigateScreen?: string;
  /**
   * @remarks
   * The package name of the application invoked by WhatsApp. This parameter is valid for WhatsApp templates where the category is Authentication and the button type is ONE_TAP or ZERO_TAP.
   * 
   * @example
   * com.aliyun.pack.***
   */
  packageName?: string;
  /**
   * @remarks
   * The phone number.
   * 
   * @example
   * 8613800**
   */
  phoneNumber?: string;
  /**
   * @remarks
   * The signature hash value of the application invoked by WhatsApp. This parameter is valid for WhatsApp templates where the category is Authentication and the button type is ONE_TAP or ZERO_TAP.
   * 
   * @example
   * 293882
   */
  signatureHash?: string;
  /**
   * @remarks
   * The applications supported by the ONE_TAP or ZERO_TAP verification code.
   */
  supportedApps?: CreateChatappTemplateRequestComponentsButtonsSupportedApps[];
  /**
   * @remarks
   * The text of the message to be sent.
   * 
   * @example
   * CTA
   */
  text?: string;
  /**
   * @remarks
   * The validity period.
   * 
   * @example
   * 10800
   */
  ttlMinutes?: number;
  /**
   * @remarks
   * The button type. Valid values: PHONE_NUMBER, URL, and QUICK_REPLY.
   * 
   * This parameter is required.
   * 
   * @example
   * URL
   */
  type?: string;
  /**
   * @remarks
   * The URL to be accessed when the button is clicked.
   * 
   * @example
   * https://aliyun.com
   */
  url?: string;
  /**
   * @remarks
   * The URL type. Valid values: static and dynamic.
   * 
   * @example
   * static
   */
  urlType?: string;
  static names(): { [key: string]: string } {
    return {
      autofillText: 'AutofillText',
      couponCode: 'CouponCode',
      flowAction: 'FlowAction',
      flowId: 'FlowId',
      isOptOut: 'IsOptOut',
      navigateScreen: 'NavigateScreen',
      packageName: 'PackageName',
      phoneNumber: 'PhoneNumber',
      signatureHash: 'SignatureHash',
      supportedApps: 'SupportedApps',
      text: 'Text',
      ttlMinutes: 'TtlMinutes',
      type: 'Type',
      url: 'Url',
      urlType: 'UrlType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autofillText: 'string',
      couponCode: 'string',
      flowAction: 'string',
      flowId: 'string',
      isOptOut: 'boolean',
      navigateScreen: 'string',
      packageName: 'string',
      phoneNumber: 'string',
      signatureHash: 'string',
      supportedApps: { 'type': 'array', 'itemType': CreateChatappTemplateRequestComponentsButtonsSupportedApps },
      text: 'string',
      ttlMinutes: 'number',
      type: 'string',
      url: 'string',
      urlType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.supportedApps)) {
      $dara.Model.validateArray(this.supportedApps);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateChatappTemplateRequestComponentsCardsCardComponentsButtons extends $dara.Model {
  /**
   * @remarks
   * The phone number.
   * 
   * @example
   * 8613800**
   */
  phoneNumber?: string;
  /**
   * @remarks
   * The button text.
   * 
   * @example
   * CTA
   */
  text?: string;
  /**
   * @remarks
   * The button type in the carousel template. Valid values: URL, PHONE_NUMBER, and QUICK_REPLY.
   * 
   * This parameter is required.
   * 
   * @example
   * URL
   */
  type?: string;
  /**
   * @remarks
   * The URL to be accessed when the button is clicked.
   * 
   * @example
   * https://aliyun.com
   */
  url?: string;
  /**
   * @remarks
   * The URL type. Valid values: static and dynamic.
   * 
   * @example
   * static
   */
  urlType?: string;
  static names(): { [key: string]: string } {
    return {
      phoneNumber: 'PhoneNumber',
      text: 'Text',
      type: 'Type',
      url: 'Url',
      urlType: 'UrlType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      phoneNumber: 'string',
      text: 'string',
      type: 'string',
      url: 'string',
      urlType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateChatappTemplateRequestComponentsCardsCardComponents extends $dara.Model {
  /**
   * @remarks
   * The buttons in the carousel card. The button type, name, and order must be consistent across all cards. Each card can have a maximum of two buttons.
   */
  buttons?: CreateChatappTemplateRequestComponentsCardsCardComponentsButtons[];
  /**
   * @remarks
   * The header format in the carousel template. Only IMAGE and VIDEO are supported. The header format must be consistent across all cards. Valid values: IMAGE and VIDEO.
   * 
   * @example
   * IMAGE
   */
  format?: string;
  /**
   * @remarks
   * The body text in the carousel card.
   * 
   * @example
   * text
   */
  text?: string;
  /**
   * @remarks
   * The component type. Valid values: BODY, HEADER, and BUTTONS.
   * 
   * This parameter is required.
   * 
   * @example
   * BODY
   */
  type?: string;
  /**
   * @remarks
   * The URL of the image or video in the header.
   * 
   * @example
   * https://aliyun.com
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      buttons: 'Buttons',
      format: 'Format',
      text: 'Text',
      type: 'Type',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      buttons: { 'type': 'array', 'itemType': CreateChatappTemplateRequestComponentsCardsCardComponentsButtons },
      format: 'string',
      text: 'string',
      type: 'string',
      url: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.buttons)) {
      $dara.Model.validateArray(this.buttons);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateChatappTemplateRequestComponentsCards extends $dara.Model {
  /**
   * @remarks
   * The list of components in the carousel card.
   */
  cardComponents?: CreateChatappTemplateRequestComponentsCardsCardComponents[];
  static names(): { [key: string]: string } {
    return {
      cardComponents: 'CardComponents',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cardComponents: { 'type': 'array', 'itemType': CreateChatappTemplateRequestComponentsCardsCardComponents },
    };
  }

  validate() {
    if(Array.isArray(this.cardComponents)) {
      $dara.Model.validateArray(this.cardComponents);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateChatappTemplateRequestComponents extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to display a warning message above the body advising users not to share their verification code with others. This parameter is valid only for WhatsApp templates where the category is Authentication and the component type is Body.
   * 
   * @example
   * false
   */
  addSecretRecommendation?: boolean;
  /**
   * @remarks
   * The buttons.
   */
  buttons?: CreateChatappTemplateRequestComponentsButtons[];
  /**
   * @remarks
   * The caption. You can add a caption when the type is Header and the format is IMAGE, DOCUMENT, or VIDEO.
   * 
   * @example
   * This is a video
   */
  caption?: string;
  /**
   * @remarks
   * The list of cards in the carousel template.
   * 
   * @example
   * []
   */
  cards?: CreateChatappTemplateRequestComponentsCards[];
  /**
   * @remarks
   * The validity period of the verification code in minutes for WhatsApp authentication templates. This parameter is valid only for WhatsApp messages where the category is Authentication and the component type is Footer. This information is displayed in the footer.
   * 
   * @example
   * 5
   */
  codeExpirationMinutes?: number;
  /**
   * @remarks
   * The duration of the Viber video message. Valid values: 0 to 600.
   * 
   * @example
   * 120
   */
  duration?: number;
  /**
   * @remarks
   * The file name. You can specify a file name when the type is Header and the format is DOCUMENT.
   * 
   * @example
   * name.txt
   */
  fileName?: string;
  /**
   * @remarks
   * The file type of the Viber file message.
   * 
   * @example
   * docx
   */
  fileType?: string;
  /**
   * @remarks
   * The format. Valid values: TEXT, IMAGE, DOCUMENT, and VIDEO.
   * 
   * @example
   * IMAGE
   */
  format?: string;
  /**
   * @remarks
   * Specifies whether the limited-time offer (LTO) template has an expiration time.
   * 
   * @example
   * true
   */
  hasExpiration?: boolean;
  /**
   * @remarks
   * The text of the message to be sent.
   * 
   * @example
   * body
   */
  text?: string;
  /**
   * @remarks
   * The thumbnail for Viber video messages.
   * 
   * @example
   * https://img.png
   */
  thumbUrl?: string;
  /**
   * @remarks
   * The component type.
   * Valid values: BODY, HEADER, FOOTER, and BUTTONS.
   * 
   * This parameter is required.
   * 
   * @example
   * HEADER
   */
  type?: string;
  /**
   * @remarks
   * The media path.
   * 
   * @example
   * https://img.png
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      addSecretRecommendation: 'AddSecretRecommendation',
      buttons: 'Buttons',
      caption: 'Caption',
      cards: 'Cards',
      codeExpirationMinutes: 'CodeExpirationMinutes',
      duration: 'Duration',
      fileName: 'FileName',
      fileType: 'FileType',
      format: 'Format',
      hasExpiration: 'HasExpiration',
      text: 'Text',
      thumbUrl: 'ThumbUrl',
      type: 'Type',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addSecretRecommendation: 'boolean',
      buttons: { 'type': 'array', 'itemType': CreateChatappTemplateRequestComponentsButtons },
      caption: 'string',
      cards: { 'type': 'array', 'itemType': CreateChatappTemplateRequestComponentsCards },
      codeExpirationMinutes: 'number',
      duration: 'number',
      fileName: 'string',
      fileType: 'string',
      format: 'string',
      hasExpiration: 'boolean',
      text: 'string',
      thumbUrl: 'string',
      type: 'string',
      url: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.buttons)) {
      $dara.Model.validateArray(this.buttons);
    }
    if(Array.isArray(this.cards)) {
      $dara.Model.validateArray(this.cards);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateChatappTemplateRequest extends $dara.Model {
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
  components?: CreateChatappTemplateRequestComponents[];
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
  example?: { [key: string]: string };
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
      components: 'Components',
      custSpaceId: 'CustSpaceId',
      custWabaId: 'CustWabaId',
      example: 'Example',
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
      components: { 'type': 'array', 'itemType': CreateChatappTemplateRequestComponents },
      custSpaceId: 'string',
      custWabaId: 'string',
      example: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      isvCode: 'string',
      language: 'string',
      messageSendTtlSeconds: 'number',
      name: 'string',
      productSetId: 'string',
      templateType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.components)) {
      $dara.Model.validateArray(this.components);
    }
    if(this.example) {
      $dara.Model.validateMap(this.example);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

