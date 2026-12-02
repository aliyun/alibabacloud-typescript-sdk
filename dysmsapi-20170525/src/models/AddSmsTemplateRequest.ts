// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddSmsTemplateRequest extends $dara.Model {
  ownerId?: number;
  /**
   * @remarks
   * The description of the SMS template application. The description can be up to 100 characters in length.
   * 
   * The description serves as reference information for template review. A complete description helps reviewers understand your business scenario and improves review efficiency. Guidelines:
   * 
   * - Provide the usage scenario of your launched business.
   * - Provide real-scenario SMS examples that reflect your business scenario.
   * - Provide the parameter values of variables and describe the business scenario and the reason for selecting the variable attributes in detail.
   * - Provide the website link, ICP-filed domain name, or app marketplace download link of your actual business.
   * - For logon scenarios, provide a test account and password.
   * 
   * This parameter is required.
   * 
   * @example
   * Apply for verification code SMS.
   */
  remark?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The template content. The content can be up to 500 characters in length.
   * 
   * The template content and variable content must comply with the [SMS template specifications](https://help.aliyun.com/document_detail/463161.html). Otherwise, the template will fail the review. You can also view common template examples on the [Apply for template](https://dysms.console.aliyun.com/domestic/text/template/add) page. Using example templates can improve the review efficiency and approval rate. For more information about variable specifications, see [TemplateContent parameter variable specifications](https://help.aliyun.com/document_detail/2806243.html).
   * 
   * This parameter is required.
   * 
   * @example
   * You are applying for mobile registration. The verification code is ${code}, valid for 5 minutes.
   */
  templateContent?: string;
  /**
   * @remarks
   * The template name. The name can be up to 30 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * Verification code.
   */
  templateName?: string;
  /**
   * @remarks
   * The SMS type. Valid values:
   * 
   * - **0**: authenticate.
   * - **1**: SMS notification.
   * - **2**: promotional SMS.
   * - **3**: international/Hong Kong, Macao, and Taiwan message.
   * 
   * > Only users who verify your identity - Enterprise account can apply for promotional SMS messages and international/Hong Kong, Macao, and Taiwan messages. For details about the differences between individual and enterprise user privileges, see [Before you begin](https://help.aliyun.com/document_detail/55324.html).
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

