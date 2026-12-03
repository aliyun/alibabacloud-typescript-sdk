// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchSendMailShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The sender address configured in the console.
   * 
   * This parameter is required.
   * 
   * @example
   * test@example.com
   */
  accountName?: string;
  /**
   * @remarks
   * Valid values:
   * - 0: Random account.
   * - 1: Sender address.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  addressType?: number;
  /**
   * @remarks
   * Specifies whether to enable data tracking. Valid values:
   * - 1: Enabled.
   * - 0: Disabled. This is the default value.
   * 
   * @example
   * 0
   */
  clickTrace?: string;
  /**
   * @remarks
   * Specifies whether to enable domain-level authentication. Valid values:
   * 
   * - true: Enables domain-level authentication.
   * 
   * - false: Disables domain-level authentication.
   * 
   * This parameter is used only for domain-level authentication. Ignore this parameter for sender address-level authentication.
   * 
   * 1. Create the address domain-auth-created-by-system@example.com in the console. Keep the prefix before @ fixed and use your own domain name as the suffix.
   * 
   * 2.
   * 
   * **API scenario**
   * 
   * If AccountName is set to the domain name, the recipient sees domain-auth-created-by-system@example.com as the sender.
   * 
   * If AccountName is set to a custom sender address of the domain name, the recipient sees the custom sender address as the sender.
   * 
   * **SMTP scenario**
   * 
   * a. Call the ModifyPWByDomain operation to set the domain name password.
   * 
   * b. Use the domain name and the set password for authentication. Pass a custom address, such as user@example.com, as the actual sender in the mailfrom parameter. The recipient sees user@example.com as the sender.
   * 
   * @example
   * true
   */
  domainAuth?: boolean;
  /**
   * @remarks
   * The email header settings.
   * 
   * Both standard and non-standard fields must comply with the syntax requirements for headers in the standard. For API email sending, you can pass up to 10 headers through the headers field. Headers that exceed the limit are ignored. SMTP has no limit.
   * 
   * 1. Standard fields
   * 
   * Message-ID, List-Unsubscribe, and List-Unsubscribe-Post.
   * 
   * Standard fields overwrite the original values in the email header.
   * 
   * 2. Non-standard fields
   * 
   * Case-insensitive.
   * 
   * a. Starts with X-User-: Not pushed to EventBridge (EB) or Message Service (MNS). This is required only for the API. SMTP allows any custom prefix.
   * 
   * b. Starts with X-User-Notify-: Pushed to EB and MNS. Supported by both the API and SMTP.
   * 
   * When pushed to EB or MNS, the header field includes these fields.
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
   * The ID of the independent IP address pool. Users who have purchased independent IP addresses can use this parameter to specify the outbound IP address for this email sending.
   * 
   * @example
   * e4xxxxxe-4xx0-4xx3-8xxa-74cxxxxx1cef
   */
  ipPoolId?: string;
  ownerId?: number;
  /**
   * @remarks
   * The recipient list. The number of recipients cannot exceed 100. This parameter and ReceiversName are mutually exclusive. If both Receivers and ReceiversName are specified, ReceiversName takes precedence. Example: [{"To":["Jackie@example.com"],"TemplateData":{"UserName":"Jackie"}},{"To":["Tom@example.com"],"TemplateData":{"UserName":"Tom"}}]
   */
  receiversShrink?: string;
  /**
   * @remarks
   * The name of the pre-created recipient list to which recipients have been uploaded.
   * 
   * Note:
   * 
   * The number of recipients in the list must not exceed the remaining daily quota. Otherwise, the email sending fails.
   * 
   * The recipient list must not be deleted for at least 10 minutes after the task is triggered. Otherwise, the email sending may fail.
   * 
   * @example
   * test2
   */
  receiversName?: string;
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
   * Xiaohong
   */
  replyAddressAlias?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The name of the email tag.
   * 
   * @example
   * test3
   */
  tagName?: string;
  /**
   * @remarks
   * The custom email content. You can directly specify the content to send without creating a template in advance. This parameter and TemplateName are mutually exclusive. If both TemplateContent and TemplateName are specified, TemplateName takes precedence.
   */
  templateContentShrink?: string;
  /**
   * @remarks
   * The name of the pre-created and approved template.
   * 
   * @example
   * test1
   */
  templateName?: string;
  /**
   * @remarks
   * The filtering level. For more information, see [Unsubscribe link generation and filtering mechanism](https://help.aliyun.com/document_detail/2689048.html). Valid values:
   * - disabled: Does not filter.
   * - default: Uses the default policy. Bulk addresses are filtered at the sender address level.
   * - mailfrom: Filtered at the sender address level.
   * - mailfrom_domain: Filtered at the sender domain name level.
   * - edm_id: Filtered at the account level.
   * 
   * @example
   * mailfrom_domain
   */
  unSubscribeFilterLevel?: string;
  /**
   * @remarks
   * The type of the generated unsubscribe link. For more information, see [Unsubscribe link generation and filtering mechanism](https://help.aliyun.com/document_detail/2689048.html). Valid values:
   * - disabled: Does not generate an unsubscribe link.
   * - default: Uses the default policy. An unsubscribe link is generated when a bulk sender address sends emails to specific domain names, such as those containing the keywords "gmail", "yahoo", "google", "aol.com", "hotmail", "outlook", and "ymail.com". The display language is automatically identified based on the recipient\"s browser settings.
   * 
   * @example
   * default
   */
  unSubscribeLinkType?: string;
  static names(): { [key: string]: string } {
    return {
      accountName: 'AccountName',
      addressType: 'AddressType',
      clickTrace: 'ClickTrace',
      domainAuth: 'DomainAuth',
      headers: 'Headers',
      ipPoolId: 'IpPoolId',
      ownerId: 'OwnerId',
      receiversShrink: 'Receivers',
      receiversName: 'ReceiversName',
      replyAddress: 'ReplyAddress',
      replyAddressAlias: 'ReplyAddressAlias',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      tagName: 'TagName',
      templateContentShrink: 'TemplateContent',
      templateName: 'TemplateName',
      unSubscribeFilterLevel: 'UnSubscribeFilterLevel',
      unSubscribeLinkType: 'UnSubscribeLinkType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountName: 'string',
      addressType: 'number',
      clickTrace: 'string',
      domainAuth: 'boolean',
      headers: 'string',
      ipPoolId: 'string',
      ownerId: 'number',
      receiversShrink: 'string',
      receiversName: 'string',
      replyAddress: 'string',
      replyAddressAlias: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      tagName: 'string',
      templateContentShrink: 'string',
      templateName: 'string',
      unSubscribeFilterLevel: 'string',
      unSubscribeLinkType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

