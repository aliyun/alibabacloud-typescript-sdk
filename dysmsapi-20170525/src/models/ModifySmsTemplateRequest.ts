// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifySmsTemplateRequest extends $dara.Model {
  ownerId?: number;
  /**
   * @remarks
   * The application description for the SMS template. The description can be up to 100 characters in length.
   * 
   * This is reference information for template review. A complete application description helps reviewers understand your business scenarios and improves review efficiency. Guidelines:
   * 
   * - You can provide the usage scenarios of your launched business.
   * - You can provide SMS examples in real scenarios to reflect your business scenarios.
   * - You can provide the parameter passing content of variables to describe the business usage scenarios in detail and explain the reasons for choosing the variable attributes.
   * - You can provide website links, ICP-filed domain names, or app store download links for your actual business.
   * - For logon scenarios, you can provide a test account and password.
   * 
   * This parameter is required.
   * 
   * @example
   * Mobile phone registration and logon
   */
  remark?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The code of the SMS template that failed the review.
   * 
   * - Call the [QuerySmsTemplateList](https://help.aliyun.com/document_detail/419288.html) API operation to obtain the code of the SMS template that failed the review.
   * - View the code of the SMS template that failed the review on the [Template Management](https://dysms.console.aliyun.com/domestic/text/template) page.
   * 
   * This parameter is required.
   * 
   * @example
   * SMS_15255****
   */
  templateCode?: string;
  /**
   * @remarks
   * The template content. The content can be up to 500 characters in length.
   * 
   * The template content and variable content must comply with the [SMS template specifications](https://help.aliyun.com/document_detail/463161.html). Otherwise, the template fails the review. You can also view common template examples on the [Apply for Template](https://dysms.console.aliyun.com/domestic/text/template/add) page. Using example templates can improve review efficiency and success rate. For variable specifications, see [Variable specifications for the TemplateContent parameter](https://help.aliyun.com/document_detail/2806243.html).
   * 
   * This parameter is required.
   * 
   * @example
   * You are applying for mobile phone registration. The verification code is: ${code}. It is valid for 5 minutes!
   */
  templateContent?: string;
  /**
   * @remarks
   * The template name. The name must be 1 to 30 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * Verification code template
   */
  templateName?: string;
  /**
   * @remarks
   * The SMS type. Valid values:
   * 
   * - **0**: Verification code.
   * - **1**: SMS notification.
   * - **2**: Promotional SMS.
   * - **3**: International, Hong Kong, Macao, and Taiwan messages.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  templateType?: number;
  static names(): { [key: string]: string } {
    return {
      ownerId: 'OwnerId',
      remark: 'Remark',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      templateCode: 'TemplateCode',
      templateContent: 'TemplateContent',
      templateName: 'TemplateName',
      templateType: 'TemplateType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ownerId: 'number',
      remark: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      templateCode: 'string',
      templateContent: 'string',
      templateName: 'string',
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

