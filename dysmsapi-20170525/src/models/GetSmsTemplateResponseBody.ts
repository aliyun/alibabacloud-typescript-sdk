// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSmsTemplateResponseBodyAuditInfo extends $dara.Model {
  /**
   * @remarks
   * The review time. The time is in the YYYY-MM-DD HH:mm:ss format.
   * 
   * @example
   * 2024-06-03 11:20:34
   */
  auditDate?: string;
  /**
   * @remarks
   * The reason for the review rejection.
   * 
   * @example
   * The template content contains typos
   */
  rejectInfo?: string;
  static names(): { [key: string]: string } {
    return {
      auditDate: 'AuditDate',
      rejectInfo: 'RejectInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      auditDate: 'string',
      rejectInfo: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSmsTemplateResponseBodyFileUrlList extends $dara.Model {
  fileUrl?: string[];
  static names(): { [key: string]: string } {
    return {
      fileUrl: 'FileUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileUrl: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.fileUrl)) {
      $dara.Model.validateArray(this.fileUrl);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSmsTemplateResponseBodyMoreDataFileUrlList extends $dara.Model {
  moreDataFileUrl?: string[];
  static names(): { [key: string]: string } {
    return {
      moreDataFileUrl: 'MoreDataFileUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      moreDataFileUrl: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.moreDataFileUrl)) {
      $dara.Model.validateArray(this.moreDataFileUrl);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSmsTemplateResponseBodySignInfoListSignInfoList extends $dara.Model {
  saleSkuCode?: string;
  signName?: string;
  skuName?: string;
  skuStatus?: number;
  static names(): { [key: string]: string } {
    return {
      saleSkuCode: 'SaleSkuCode',
      signName: 'SignName',
      skuName: 'SkuName',
      skuStatus: 'SkuStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      saleSkuCode: 'string',
      signName: 'string',
      skuName: 'string',
      skuStatus: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSmsTemplateResponseBodySignInfoList extends $dara.Model {
  signInfoList?: GetSmsTemplateResponseBodySignInfoListSignInfoList[];
  static names(): { [key: string]: string } {
    return {
      signInfoList: 'SignInfoList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      signInfoList: { 'type': 'array', 'itemType': GetSmsTemplateResponseBodySignInfoListSignInfoList },
    };
  }

  validate() {
    if(Array.isArray(this.signInfoList)) {
      $dara.Model.validateArray(this.signInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSmsTemplateResponseBodySignList extends $dara.Model {
  signList?: string[];
  static names(): { [key: string]: string } {
    return {
      signList: 'SignList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      signList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.signList)) {
      $dara.Model.validateArray(this.signList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSmsTemplateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The Common scenarios content.
   * 
   * @example
   * http://www.aliyun.com/
   */
  applyScene?: string;
  /**
   * @remarks
   * The review information.
   */
  auditInfo?: GetSmsTemplateResponseBodyAuditInfo;
  /**
   * @remarks
   * The status code of the request. Valid values:
   * 
   * * OK: The request is successful.
   * * Other error codes: For more information, see [API error codes](https://help.aliyun.com/document_detail/101346.html).
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The time when the message template was created. The time is in the YYYY-MM-DD HH:mm:ss format.
   * 
   * @example
   * 2024-06-03 10:02:34
   */
  createDate?: string;
  fileUrlList?: GetSmsTemplateResponseBodyFileUrlList;
  /**
   * @remarks
   * The type of the international or Hong Kong, Macao, and Taiwan template. When the **TemplateType** parameter is set to **3**, valid values of this parameter are:
   * - **0**: SMS notification.
   * - **1**: Promotional message.
   * - **2**: Verification code.
   * 
   * @example
   * 0
   */
  intlType?: number;
  /**
   * @remarks
   * The description of the status code.
   * 
   * @example
   * OK
   */
  message?: string;
  moreDataFileUrlList?: GetSmsTemplateResponseBodyMoreDataFileUrlList;
  /**
   * @remarks
   * The ticket ID.
   * 
   * This parameter is used by reviewers when querying the review. You must provide this ticket ID when requesting an expedited review.
   * 
   * @example
   * 2003019****
   */
  orderId?: string;
  /**
   * @remarks
   * The associated message signature when the template is applied for.
   * 
   * @example
   * Alibaba Cloud
   */
  relatedSignName?: string;
  /**
   * @remarks
   * The application description of the message template, which is one of the reference information for template review.
   * 
   * @example
   * Apply for a verification code template
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the request. The ID is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot and locate issues.
   * 
   * @example
   * F655A8D5-B967-440B-8683-DAD6FF8DE990
   */
  requestId?: string;
  signInfoList?: GetSmsTemplateResponseBodySignInfoList;
  signList?: GetSmsTemplateResponseBodySignList;
  /**
   * @remarks
   * The code of the message template.
   * 
   * @example
   * SMS_20375****
   */
  templateCode?: string;
  /**
   * @remarks
   * The content of the message template.
   * 
   * @example
   * You are registering with your mobile phone number. The verification code is: ${code}. It is valid for 5 minutes
   */
  templateContent?: string;
  /**
   * @remarks
   * The name of the message template.
   * 
   * @example
   * Verification code
   */
  templateName?: string;
  /**
   * @remarks
   * The review status of the template. Valid values:
   * 
   * - **0**: Under review.
   * - **1**: Approved.
   * - **2**: Rejected. The reason for the rejection is returned. Refer to [Suggestions for handling SMS review failures](https://www.alibabacloud.com/help/en/sms/user-guide/causes-of-application-failures-and-suggestions), call the [UpdateSmsTemplate](https://www.alibabacloud.com/help/en/sms/developer-reference/api-dysmsapi-2017-05-25-updatesmstemplate) operation, or modify the message template on the [Template Management](https://dysms.console.aliyun.com/domestic/text/template) page.
   * - **10**: Review canceled.
   * 
   * @example
   * 2
   */
  templateStatus?: string;
  /**
   * @remarks
   * The template tag. Valid values:
   * 
   * - 2: Custom template created by the user.
   * 
   * - 3: Template provided by the system.
   * 
   * - 4: Test template.
   * 
   * @example
   * 2
   */
  templateTag?: number;
  /**
   * @remarks
   * The message type. Valid values:
   * 
   * - **0**: Verification code used to authenticate.
   * - **1**: SMS notification.
   * - **2**: Promotional message.
   * - **3**: International or Hong Kong, Macao, and Taiwan message.
   * 
   * > Only users who verify your identity - Enterprise account can apply for promotional messages and international or Hong Kong, Macao, and Taiwan messages. For details about the differences in privileges between individual and enterprise users, see [Usage notes](https://www.alibabacloud.com/help/en/sms/user-guide/usage-notes).
   * 
   * @example
   * 0
   */
  templateType?: string;
  /**
   * @remarks
   * The template variable rules.
   * 
   * For more information about the template variable rules, see [Sample document](https://www.alibabacloud.com/help/en/sms/templaterule-template-variable-parameter-filling-example).
   * 
   * @example
   * {"code":"characterWithNumber"}
   */
  variableAttribute?: string;
  /**
   * @remarks
   * The audit status of each carrier. This parameter is returned only for digital messages.
   * 
   * 
   * The key represents the carrier. Valid values:
   * 
   * - MOBILE_VENDOR: China Mobile.
   * 
   * - TELECOM_VENDOR: China Telecom.
   * 
   * - UNICOM_VENDOR: China Unicom.
   * 
   * The value represents the audit status. Valid values: 
   * 
   * - 0: Under review.
   * 
   * - 1: Approved.
   * 
   * - 2: Rejected.
   * 
   * - 15: Invalid.
   * 
   * @example
   * {
   *     "MOBILE_VENDOR": 0,
   *     "TELCOM_VENDOR": 0,
   *     "UNICOM_VENDOR": 0
   *   }
   */
  vendorAuditStatus?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      applyScene: 'ApplyScene',
      auditInfo: 'AuditInfo',
      code: 'Code',
      createDate: 'CreateDate',
      fileUrlList: 'FileUrlList',
      intlType: 'IntlType',
      message: 'Message',
      moreDataFileUrlList: 'MoreDataFileUrlList',
      orderId: 'OrderId',
      relatedSignName: 'RelatedSignName',
      remark: 'Remark',
      requestId: 'RequestId',
      signInfoList: 'SignInfoList',
      signList: 'SignList',
      templateCode: 'TemplateCode',
      templateContent: 'TemplateContent',
      templateName: 'TemplateName',
      templateStatus: 'TemplateStatus',
      templateTag: 'TemplateTag',
      templateType: 'TemplateType',
      variableAttribute: 'VariableAttribute',
      vendorAuditStatus: 'VendorAuditStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applyScene: 'string',
      auditInfo: GetSmsTemplateResponseBodyAuditInfo,
      code: 'string',
      createDate: 'string',
      fileUrlList: GetSmsTemplateResponseBodyFileUrlList,
      intlType: 'number',
      message: 'string',
      moreDataFileUrlList: GetSmsTemplateResponseBodyMoreDataFileUrlList,
      orderId: 'string',
      relatedSignName: 'string',
      remark: 'string',
      requestId: 'string',
      signInfoList: GetSmsTemplateResponseBodySignInfoList,
      signList: GetSmsTemplateResponseBodySignList,
      templateCode: 'string',
      templateContent: 'string',
      templateName: 'string',
      templateStatus: 'string',
      templateTag: 'number',
      templateType: 'string',
      variableAttribute: 'string',
      vendorAuditStatus: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(this.auditInfo && typeof (this.auditInfo as any).validate === 'function') {
      (this.auditInfo as any).validate();
    }
    if(this.fileUrlList && typeof (this.fileUrlList as any).validate === 'function') {
      (this.fileUrlList as any).validate();
    }
    if(this.moreDataFileUrlList && typeof (this.moreDataFileUrlList as any).validate === 'function') {
      (this.moreDataFileUrlList as any).validate();
    }
    if(this.signInfoList && typeof (this.signInfoList as any).validate === 'function') {
      (this.signInfoList as any).validate();
    }
    if(this.signList && typeof (this.signList as any).validate === 'function') {
      (this.signList as any).validate();
    }
    if(this.vendorAuditStatus) {
      $dara.Model.validateMap(this.vendorAuditStatus);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

