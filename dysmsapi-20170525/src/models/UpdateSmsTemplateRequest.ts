// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSmsTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The business scenario.
   *  - If the scenario of the SMS signature associated with the template is "Online APP", `ApplySceneContent` must be an app link that starts with `http://` or `https://`.
   *  - If the scenario of the SMS signature associated with the template is "Registered trademark name" or "Enterprise or public institution name", `ApplySceneContent` is required.
   * 
   * @example
   * http://www.aliyun.com/
   */
  applySceneContent?: string;
  /**
   * @remarks
   * The international or Chinese Hong Kong, Chinese Macao, or Chinese Taiwan template type. When the **TemplateType** parameter is set to **3**, set this parameter for international or Chinese Hong Kong, Chinese Macao, or Chinese Taiwan templates. Valid values:
   * - **0**: SMS notification.
   * - **1**: Promotional SMS.
   * - **2**: Verification code.
   * 
   * @example
   * 0
   */
  intlType?: number;
  /**
   * @remarks
   * Additional materials. You can upload supplementary business proof files or business screenshots to help reviewers understand your business details. If the SMS template you are applying for is a promotional SMS (TemplateType is 2), upload user authorization proof materials. For details, see [User authorization proof material upload specifications](https://help.aliyun.com/document_detail/312341.html).
   */
  moreData?: string[];
  ownerId?: number;
  /**
   * @remarks
   * The SMS signature associated with the template application.
   * 
   * @example
   * Alibaba Cloud
   */
  relatedSignName?: string;
  /**
   * @remarks
   * Describe the business scenario in which you use SMS or provide an online link to the business scenario. Provide a complete SMS example with variable content filled in. Complete information helps improve the template review pass rate. If you do not fill in the information as required or leave it empty, the template review may be affected.
   * 
   * @example
   * Verification code for login scenario
   */
  remark?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The Short Message Service specification code. Only verification code type templates support selecting an SMS service specification.
   */
  saleSkuCode?: string;
  /**
   * @remarks
   * The code of the template that failed the review. You can view the codes of templates that failed the review on the [China Mainland Messages > Template Management](https://dysms.console.aliyun.com/domestic/text/template) tab in the console. You can also call the [QuerySmsTemplateList](~~QuerySmsTemplateList~~) operation to query the codes of templates that failed the review.
   * 
   * This parameter is required.
   * 
   * @example
   * SMS_152550****
   */
  templateCode?: string;
  /**
   * @remarks
   * The template content. The content can be up to 500 characters in length.
   * 
   * The template content and variable content must comply with the [SMS template specifications](https://help.aliyun.com/document_detail/463161.html). Otherwise, the template will fail the review. You can also view common template examples on the [Apply for Template](https://dysms.console.aliyun.com/domestic/text/template/add) page. Using example templates can improve the review efficiency and success rate. For variable specifications, see [TemplateContent parameter variable specifications](https://help.aliyun.com/document_detail/2806243.html).
   * 
   * This parameter is required.
   * 
   * @example
   * You are applying for mobile registration. The verification code is ${code}, valid for 5 minutes!
   */
  templateContent?: string;
  /**
   * @remarks
   * The template name. The name can be up to 30 characters in length. You can view the names of templates that failed the review on the [China Mainland Messages > Template Management](https://dysms.console.aliyun.com/domestic/text/template) tab in the console. You can also call the [QuerySmsTemplateList](~~QuerySmsTemplateList~~) operation to query the names of SMS templates that failed the review.
   * 
   * This parameter is required.
   * 
   * @example
   * Verification code template
   */
  templateName?: string;
  /**
   * @remarks
   * The template variable rules. For information about how to fill in variable rules, see the [example documentation](https://help.aliyun.com/document_detail/2806243.html).
   * 
   * @example
   * {"code":"characterWithNumber"}
   */
  templateRule?: string;
  /**
   * @remarks
   * The SMS type. Valid values:
   * 
   * - **0**: Verification code.
   * - **1**: SMS notification.
   * - **2**: Promotional SMS.
   * - **3**: International or Chinese Hong Kong, Chinese Macao, or Chinese Taiwan message.
   * 
   * > Only enterprise-authenticated users can apply for promotional SMS and international or Chinese Hong Kong, Chinese Macao, or Chinese Taiwan messages. For details about the differences between individual and enterprise user privileges, see [Usage notes](https://www.alibabacloud.com/help/en/sms/user-guide/usage-notes).
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  templateType?: number;
  /**
   * @remarks
   * >Warning: 
   * To manage SMS content security, SMS content that contains traffic-driving information such as phone numbers and links may be blocked by carriers, resulting in delivery failures. Avoid including such information in SMS templates to reduce the risk of delivery failures.
   * 
   * The JSON string of the traffic-driving information list.
   * >Notice: The value is in JSON format. Convert it to a string before passing it in.
   * 
   * ### 1. Field description:
   * 
   * {
   *     "trafficDrivingType":"Traffic-driving type",
   *     "trafficDrivingContent":"Traffic-driving content",
   *     "variableName":"Variable name",
   *     "companyName":"Enterprise or public institution name",
   *     "organizationCode":"Unified social credit code",
   *     "icpNo":"ICP filing/license number",
   *     "icpPicOssKey":"ICP filing screenshot OssKey",
   *     "companyDifferentFromSignQuaReason":"Reason why the enterprise or public institution name differs from the signature qualification"
   * }
   * 
   * ### 2. Precautions:
   * 
   * - If the value is not a variable, do not pass in variableName.
   * 
   * - If the enterprise or public institution name differs from the enterprise or public institution name in the signature qualification, pass in companyDifferentFromSignQuaReason.
   * 
   * - If trafficDrivingType=DOMAIN, pass in all parameters.
   * 
   * - If trafficDrivingType is set to other values, pass in trafficDrivingType, trafficDrivingContent, variableName (as needed), companyName, organizationCode, and companyDifferentFromSignQuaReason (as needed).
   * 
   * ### 3. Enumeration values for trafficDrivingType:
   * >Warning: Due to regulatory requirements, mobile phone numbers are not supported.
   * 
   * - DOMAIN: Domain name link.
   * - FIXED_PHONE: Landline phone number.
   * - 400_PHONE: Phone number starting with 400.
   * - 800_PHONE: Phone number starting with 800.
   * - 95_PHONE: Phone number starting with 95.
   * - 96_PHONE: Phone number starting with 96.
   * - 1_PHONE: Phone number starting with 1, 3 to 8 digits.
   * - OTHER_PHONE: Other phone numbers.
   * 
   * @example
   * [{"trafficDrivingType":"DOMAIN","trafficDrivingContent":"aliyun.com","companyName":"Alibaba Cloud Computing Co., Ltd.","organizationCode":"91330****73959654P","icpNo":"ZheB2-20****01-4","icpPicOssKey":"db7784d8-cb0c-498f-****-295f1ad6d665_mf29l7nf.png","companyDifferentFromSignQuaReason":"This is an explanatory note"},{"trafficDrivingType":"1_PHONE","trafficDrivingContent":"1**86","variableName":"my1Phone","companyName":"Alibaba Cloud Computing Co., Ltd.","organizationCode":"91330****73959654P","companyDifferentFromSignQuaReason":"This is an explanatory note"}]
   */
  trafficDriving?: string;
  static names(): { [key: string]: string } {
    return {
      applySceneContent: 'ApplySceneContent',
      intlType: 'IntlType',
      moreData: 'MoreData',
      ownerId: 'OwnerId',
      relatedSignName: 'RelatedSignName',
      remark: 'Remark',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      saleSkuCode: 'SaleSkuCode',
      templateCode: 'TemplateCode',
      templateContent: 'TemplateContent',
      templateName: 'TemplateName',
      templateRule: 'TemplateRule',
      templateType: 'TemplateType',
      trafficDriving: 'TrafficDriving',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applySceneContent: 'string',
      intlType: 'number',
      moreData: { 'type': 'array', 'itemType': 'string' },
      ownerId: 'number',
      relatedSignName: 'string',
      remark: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      saleSkuCode: 'string',
      templateCode: 'string',
      templateContent: 'string',
      templateName: 'string',
      templateRule: 'string',
      templateType: 'number',
      trafficDriving: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.moreData)) {
      $dara.Model.validateArray(this.moreData);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

