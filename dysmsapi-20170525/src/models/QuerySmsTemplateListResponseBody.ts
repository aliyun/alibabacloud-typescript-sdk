// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QuerySmsTemplateListResponseBodySmsTemplateListReason extends $dara.Model {
  /**
   * @remarks
   * The time when the template was rejected. The time is in the yyyy-MM-dd HH:mm:ss format.
   * 
   * @example
   * 2020-06-04 16:01:17
   */
  rejectDate?: string;
  /**
   * @remarks
   * The reason for rejection.
   * 
   * @example
   * The variable does not meet the specifications
   */
  rejectInfo?: string;
  /**
   * @remarks
   * The detailed description of the rejection reason.
   * 
   * @example
   * Variable attribute selection fault.
   * Select an appropriate variable attribute based on your business Scenarios.
   */
  rejectSubInfo?: string;
  static names(): { [key: string]: string } {
    return {
      rejectDate: 'RejectDate',
      rejectInfo: 'RejectInfo',
      rejectSubInfo: 'RejectSubInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      rejectDate: 'string',
      rejectInfo: 'string',
      rejectSubInfo: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QuerySmsTemplateListResponseBodySmsTemplateList extends $dara.Model {
  /**
   * @remarks
   * The review status of the template. Valid values:
   * 
   * - **AUDIT_STATE_INIT**: under review
   * - **AUDIT_STATE_PASS**: approved
   * - **AUDIT_STATE_NOT_PASS**: The template is rejected. You can view the reason for rejection in the Reason response parameter.
   * - **AUDIT_SATE_CANCEL**: review canceled
   * 
   * @example
   * AUDIT_STATE_PASS
   */
  auditStatus?: string;
  /**
   * @remarks
   * The time when the template was created. The time is in the yyyy-MM-dd HH:mm:ss format.
   * 
   * @example
   * 2020-06-04 11:42:17
   */
  createDate?: string;
  /**
   * @remarks
   * The ticket ID.
   * 
   * This parameter is used by reviewers when querying the review. You must provide this ticket ID when requesting an expedited review.
   * 
   * @example
   * 2004983****
   */
  orderId?: string;
  /**
   * @remarks
   * The templatetype for external use. Valid values:
   * 
   * - **0**: authenticate code message
   * - **1**: notification message
   * - **2**: promotional message
   * - **3**: international message or message to Hong Kong, Macao, or Taiwan
   * 
   * @example
   * 0
   */
  outerTemplateType?: number;
  /**
   * @remarks
   * The review return value.
   */
  reason?: QuerySmsTemplateListResponseBodySmsTemplateListReason;
  /**
   * @remarks
   * The specification code of Short Message Service.
   */
  saleSkuCode?: string;
  /**
   * @remarks
   * The name of the associated signature.
   * 
   * @example
   * Alibaba Cloud
   */
  signatureName?: string;
  /**
   * @remarks
   * The specification name of Short Message Service.
   * 
   * @example
   * Verification code - Standard
   */
  skuName?: string;
  /**
   * @remarks
   * The code of the text message template.
   * 
   * @example
   * SMS_1525***
   */
  templateCode?: string;
  /**
   * @remarks
   * The content of the template.
   * 
   * @example
   * Your verification code is ${code}. You are registering as a platform member. Thank you for your support!
   */
  templateContent?: string;
  /**
   * @remarks
   * The name of the text message template.
   * 
   * @example
   * Verification code template
   */
  templateName?: string;
  /**
   * @remarks
   * The templatetype. Valid values:
   * 
   * - **0**: notification message
   * - **1**: promotional message
   * - **2**: authenticate code message
   * - **6**: international message or message to Hong Kong, Macao, or Taiwan
   * 
   * @example
   * 2
   */
  templateType?: number;
  /**
   * @remarks
   * The JSON string of the traffic redirection information list.
   * >Notice: The data is in JSON format. Convert it to a string before passing it.
   * 
   * ### 1. Field descriptions:
   * 
   * {
   *     "trafficDrivingType":"Traffic redirection type",
   *     "trafficDrivingContent":"Traffic redirection content",
   *     "variableName":"Variable name",
   *     "companyName":Enterprise or institution name,
   *     "organizationCode":Unified social credit code,
   *     "icpNo":ICP filing or license number,
   *     "icpPicOssKey":OSS key of the ICP filing screenshot,
   *     "companyDifferentFromSignQuaReason":"Reason why the enterprise or institution name is different from the signature qualification"
   * }
   * 
   * ### 2. Precautions:
   * 
   * - If it is not a variable, do not pass variableName.
   * 
   * - If the enterprise or institution name is different from the enterprise or institution name in the associated signature qualification, pass companyDifferentFromSignQuaReason.
   * 
   * - If trafficDrivingType is DOMAIN, pass all parameters.
   * 
   * - If trafficDrivingType is other values, pass trafficDrivingType, trafficDrivingContent, variableName (optional), companyName, organizationCode, and companyDifferentFromSignQuaReason (optional).
   * 
   * ### 3. Enum values for trafficDrivingType:
   * 
   * - DOMAIN: domain name link
   * - FIXED_PHONE: landline
   * - 400_PHONE: 400-prefixed phone number
   * - 800_PHONE: 800-prefixed phone number
   * - 95_PHONE: 95-prefixed phone number
   * - 96_PHONE: 96-prefixed phone number
   * - 1_PHONE: 1-prefixed, 3- to 5-digit phone number
   * - OTHER_PHONE: other number
   * 
   * @example
   * [{"trafficDrivingType":"DOMAIN","trafficDrivingContent":"aliyun.com","companyName":"Alibaba Cloud Computing Ltd.","organizationCode":"91330****73959654P","icpNo":"浙B2-20****01-4","icpPicOssKey":"db7784d8-cb0c-498f-****-295f1ad6d665_mf29l7nf.png","companyDifferentFromSignQuaReason":"This is a piece of descriptive text"},{"trafficDrivingType":"1_PHONE","trafficDrivingContent":"1**86","variableName":"my1Phone","companyName":"Alibaba Cloud Computing Ltd.","organizationCode":"91330****73959654P","companyDifferentFromSignQuaReason":"This is a piece of descriptive text"}]
   */
  trafficDriving?: string;
  static names(): { [key: string]: string } {
    return {
      auditStatus: 'AuditStatus',
      createDate: 'CreateDate',
      orderId: 'OrderId',
      outerTemplateType: 'OuterTemplateType',
      reason: 'Reason',
      saleSkuCode: 'SaleSkuCode',
      signatureName: 'SignatureName',
      skuName: 'SkuName',
      templateCode: 'TemplateCode',
      templateContent: 'TemplateContent',
      templateName: 'TemplateName',
      templateType: 'TemplateType',
      trafficDriving: 'TrafficDriving',
    };
  }

  static types(): { [key: string]: any } {
    return {
      auditStatus: 'string',
      createDate: 'string',
      orderId: 'string',
      outerTemplateType: 'number',
      reason: QuerySmsTemplateListResponseBodySmsTemplateListReason,
      saleSkuCode: 'string',
      signatureName: 'string',
      skuName: 'string',
      templateCode: 'string',
      templateContent: 'string',
      templateName: 'string',
      templateType: 'number',
      trafficDriving: 'string',
    };
  }

  validate() {
    if(this.reason && typeof (this.reason as any).validate === 'function') {
      (this.reason as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QuerySmsTemplateListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code of the request.
   * 
   * - A value of OK indicates that the request is successful.
   * - For other error codes, see [Error codes](https://help.aliyun.com/document_detail/101346.html).
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The current page number. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The description of the status code.
   * 
   * @example
   * OK
   */
  message?: string;
  /**
   * @remarks
   * The number of templates to return on each page. Valid values: **1** to **50**.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the request. It is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot and locate issues.
   * 
   * @example
   * 819BE656-D2E0-4858-8B21-B2E47708****
   */
  requestId?: string;
  /**
   * @remarks
   * The result list.
   */
  smsTemplateList?: QuerySmsTemplateListResponseBodySmsTemplateList[];
  /**
   * @remarks
   * The total number of templates queried.
   * 
   * @example
   * 100
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      currentPage: 'CurrentPage',
      message: 'Message',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      smsTemplateList: 'SmsTemplateList',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      currentPage: 'number',
      message: 'string',
      pageSize: 'number',
      requestId: 'string',
      smsTemplateList: { 'type': 'array', 'itemType': QuerySmsTemplateListResponseBodySmsTemplateList },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.smsTemplateList)) {
      $dara.Model.validateArray(this.smsTemplateList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

