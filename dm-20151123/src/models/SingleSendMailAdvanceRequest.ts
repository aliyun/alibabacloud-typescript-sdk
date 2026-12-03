// This file is auto-generated, don't edit it
import { Readable } from 'stream';
import * as $dara from '@darabonba/typescript';


export class SingleSendMailAdvanceRequestAttachments extends $dara.Model {
  /**
   * @remarks
   * Supported only by the new SDK version. OpenAPI and signature mechanisms are not supported.
   * 
   * @example
   * test.txt
   */
  attachmentName?: string;
  /**
   * @remarks
   * Supported only by the new SDK version. OpenAPI and signature mechanisms are not supported.
   * 
   * @example
   * C:\Users\Downloads\test.txt
   */
  attachmentUrlObject?: Readable;
  static names(): { [key: string]: string } {
    return {
      attachmentName: 'AttachmentName',
      attachmentUrlObject: 'AttachmentUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attachmentName: 'string',
      attachmentUrlObject: 'Readable',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SingleSendMailAdvanceRequestTemplate extends $dara.Model {
  /**
   * @remarks
   * The template variables and values.
   * 
   * @example
   * {"name":"Tom","age":"22"}
   */
  templateData?: { [key: string]: string };
  /**
   * @remarks
   * The template ID.
   * 
   * @example
   * 123456
   */
  templateId?: string;
  static names(): { [key: string]: string } {
    return {
      templateData: 'TemplateData',
      templateId: 'TemplateId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      templateData: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      templateId: 'string',
    };
  }

  validate() {
    if(this.templateData) {
      $dara.Model.validateMap(this.templateData);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SingleSendMailAdvanceRequest extends $dara.Model {
  /**
   * @remarks
   * The sender address configured in the console.
   * 
   * This parameter is required.
   * 
   * @example
   * test***@example.net
   */
  accountName?: string;
  /**
   * @remarks
   * The address type. Valid values:
   * - 0: random account
   * - 1: sender address
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  addressType?: number;
  /**
   * @remarks
   * Supported only by the new SDK version. OpenAPI and signature mechanisms are not supported. For more information, see [How do I send emails with attachments by using the SDK?](https://help.aliyun.com/document_detail/2937843.html).
   */
  attachments?: SingleSendMailAdvanceRequestAttachments[];
  /**
   * @remarks
   * - The list of blind carbon copy (BCC) recipients for the email.
   * - The system sends a copy with the same content as the main email to each BCC address. The BCC information is invisible to all recipients, including ToAddress and BccAddress.
   * - To protect the privacy of BCC recipients, email tracking features are disabled by default for emails sent to BCC recipients. This means that the system does not record behavioral data such as open rates and click-through rates for BCC emails. However, the billing for the sending volume, sending details, and sending status statistics are the same as those for normal emails.
   * - You can specify up to two BCC recipients for each sending task.
   * 
   * Note: The SingleSendMail operation does not have a Cc field. If you need to use CC, use the SMTP sending method.
   * 
   * @example
   * 1@example.com,2@example.com
   * 
   * **if can be null:**
   * true
   */
  bccAddress?: string;
  /**
   * @remarks
   * Specifies whether to enable the data tracking feature. Valid values:
   * - 1: Enables the data tracking feature.
   * - 0: Disables the data tracking feature. This is the default value.
   * 
   * @example
   * 0
   */
  clickTrace?: string;
  /**
   * @remarks
   * Specifies whether to enable domain-level authentication. Valid values:
   * - true
   * - false
   * 
   * This parameter is used only for domain-level authentication. Ignore this parameter for sender address-level authentication.
   * 
   * 1. Create the domain-auth-created-by-system@example.com address in the console. Keep the prefix before @ fixed and use your own domain name as the suffix.
   * 
   * 2.
   * 
   * **API scenario**
   * 
   * Set AccountName to the custom sender address of the domain name. The recipient sees the custom sender address as the sender.
   * 
   * **SMTP scenario**
   * 
   * a. Call the ModifyPWByDomain operation to set the domain name password.
   * 
   * b. Use the domain name and the set password for authentication. Pass the custom address, such as user@example.com, as the actual sender mailfrom. The recipient sees user@example.com as the sender.
   * 
   * @example
   * true
   */
  domainAuth?: boolean;
  /**
   * @remarks
   * The sender alias. The alias must be less than 15 characters in length.
   * 
   * For example, if the sender alias is set to "Jane" and the sender address is test***@example.net, the recipient sees the sender address as "Jane" test***@example.net.
   * 
   * @example
   * Jane
   */
  fromAlias?: string;
  /**
   * @remarks
   * The email header settings.
   * 
   * Both standard and non-standard fields must comply with the syntax requirements for headers in the standard. You can pass up to 10 headers through the headers field when sending emails by calling API operations. Headers that exceed the limit are ignored. SMTP has no limit.
   * 
   * 1. Standard fields: Message-ID, List-Unsubscribe, and List-Unsubscribe-Post. Standard fields overwrite the original values in the email header.
   * 
   * 2. Non-standard fields: case-insensitive.
   * a. Fields that start with X-User-: not pushed to EventBridge (EB) or Message Service (MNS). This is required only for API operations. SMTP allows any custom fields.
   * b. Fields that start with X-User-Notify-: pushed to EB and MNS. Supported by both API operations and SMTP.
   * 
   * When pushed to EB or MNS, the header field contains these fields.
   * 
   * @example
   * {
   *       "Message-ID": "<d52ce63e-a0d5-4f95-b6a9-e1256a44f5fb@example.net>",
   *       "X-User-UID1": "UID-1-000001",
   *       "X-User-UID2": "UID-2-000001",
   *       "X-User-Notify-UID1": "UID-3-000001",
   *       "X-User-Notify-UID2": "UID-4-000001"
   * 	  
   * }
   */
  headers?: string;
  /**
   * @remarks
   * The HTML body of the email.
   * Note:
   * 1. If TemplateId is specified, this parameter is optional. If both are specified, the template body is used.
   * 2. If TemplateId is not specified, you must specify either HtmlBody or TextBody based on the email content type.
   * 
   * - The size limit for URL parameters is approximately 80 KB.
   * - The size limit for body parameters in the new SDK version is approximately 8 MB. This applies to Java SDK 1.4.0 and later, Python 3 SDK 1.4.0 and later, and PHP SDK 1.4.0 and later.
   * 
   * @example
   * body
   */
  htmlBody?: string;
  /**
   * @remarks
   * The ID of the independent IP address pool. Users who have purchased independent IP addresses can use this parameter to specify the outbound IP address for the current email sending task. For more information, see [Independent IP addresses](https://help.aliyun.com/document_detail/2932088.html).
   * 
   * @example
   * e4xxxxxe-4xx0-4xx3-8xxa-74cxxxxx1cef
   */
  ipPoolId?: string;
  ownerId?: number;
  /**
   * @remarks
   * The reply-to address.
   * 
   * @example
   * test2***@example.net
   */
  replyAddress?: string;
  /**
   * @remarks
   * The alias of the reply-to address.
   * 
   * @example
   * Jane
   */
  replyAddressAlias?: string;
  /**
   * @remarks
   * Specifies whether to enable the reply-to address configured in the console. The reply-to address must be verified. Valid values: true and false.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  replyToAddress?: boolean;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The subject of the email. The subject can be up to 256 characters in length.
   * 
   * @example
   * Subject
   */
  subject?: string;
  /**
   * @remarks
   * The tag created in the DirectMail console to classify sent email batches. You can use tags to query the sending status of each email batch. If the email tracking feature is enabled, a tag is required for sending emails. The tag must be 1 to 128 characters in length and can contain letters, digits, underscores (_), and hyphens (-).
   * 
   * @example
   * test
   */
  tagName?: string;
  /**
   * @remarks
   * The template information for sending emails.
   * 
   * When a template is used for sending, the values of Subject, HtmlBody, and TextBody are ignored.
   */
  template?: SingleSendMailAdvanceRequestTemplate;
  /**
   * @remarks
   * The text body of the email.
   * 
   * Note:
   * 1. If TemplateId is specified, this parameter is optional. If both are specified, the template body is used.
   * 2. If TemplateId is not specified, you must specify either HtmlBody or TextBody based on the email content type.
   * 
   * - The size limit for URL parameters is approximately 80 KB.
   * - The size limit for body parameters in the new SDK version is approximately 8 MB. This applies to Java SDK 1.4.0 and later, Python 3 SDK 1.4.0 and later, and PHP SDK 1.4.0 and later.
   * 
   * @example
   * body
   */
  textBody?: string;
  /**
   * @remarks
   * The recipient addresses. You can separate multiple email addresses with commas (,). A maximum of 100 addresses are supported, including email groups.
   * 
   * This parameter is required.
   * 
   * @example
   * test1***@example.net
   */
  toAddress?: string;
  /**
   * @remarks
   * The filtering level. For more information, see [Unsubscribe link generation and filtering mechanism](https://help.aliyun.com/document_detail/2689048.html). Valid values:
   * - disabled: no filtering
   * - default: uses the default policy. Batch addresses are filtered at the sender address level.
   * - mailfrom: filtered at the sender address level
   * - mailfrom_domain: filtered at the sender domain name level
   * - edm_id: filtered at the account level
   * 
   * @example
   * mailfrom_domain
   */
  unSubscribeFilterLevel?: string;
  /**
   * @remarks
   * The type of the unsubscribe link. Valid values:
   * - disabled: does not generate an unsubscribe link
   * - default: uses the default policy. An unsubscribe link is generated when a batch sender address sends emails to specific domain names, such as those containing the keywords "gmail", "yahoo", "google", "aol.com", "hotmail", "outlook", and "ymail.com". For more information, see [Unsubscribe link generation and filtering mechanism](https://help.aliyun.com/document_detail/2689048.html). The display language is automatically identified based on the recipient\"s browser settings.
   * 
   * @example
   * default
   */
  unSubscribeLinkType?: string;
  static names(): { [key: string]: string } {
    return {
      accountName: 'AccountName',
      addressType: 'AddressType',
      attachments: 'Attachments',
      bccAddress: 'BccAddress',
      clickTrace: 'ClickTrace',
      domainAuth: 'DomainAuth',
      fromAlias: 'FromAlias',
      headers: 'Headers',
      htmlBody: 'HtmlBody',
      ipPoolId: 'IpPoolId',
      ownerId: 'OwnerId',
      replyAddress: 'ReplyAddress',
      replyAddressAlias: 'ReplyAddressAlias',
      replyToAddress: 'ReplyToAddress',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      subject: 'Subject',
      tagName: 'TagName',
      template: 'Template',
      textBody: 'TextBody',
      toAddress: 'ToAddress',
      unSubscribeFilterLevel: 'UnSubscribeFilterLevel',
      unSubscribeLinkType: 'UnSubscribeLinkType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountName: 'string',
      addressType: 'number',
      attachments: { 'type': 'array', 'itemType': SingleSendMailAdvanceRequestAttachments },
      bccAddress: 'string',
      clickTrace: 'string',
      domainAuth: 'boolean',
      fromAlias: 'string',
      headers: 'string',
      htmlBody: 'string',
      ipPoolId: 'string',
      ownerId: 'number',
      replyAddress: 'string',
      replyAddressAlias: 'string',
      replyToAddress: 'boolean',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      subject: 'string',
      tagName: 'string',
      template: SingleSendMailAdvanceRequestTemplate,
      textBody: 'string',
      toAddress: 'string',
      unSubscribeFilterLevel: 'string',
      unSubscribeLinkType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.attachments)) {
      $dara.Model.validateArray(this.attachments);
    }
    if(this.template && typeof (this.template as any).validate === 'function') {
      (this.template as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

