// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSmsTemplateListResponseBodyDataListTemplateTag extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * SampleValue
   */
  tagKey?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * SampleValueSampleValue
   */
  tagValue?: string;
  static names(): { [key: string]: string } {
    return {
      tagKey: 'TagKey',
      tagValue: 'TagValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tagKey: 'string',
      tagValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSmsTemplateListResponseBodyDataList extends $dara.Model {
  /**
   * @remarks
   * The template audit status.
   * 
   * @example
   * 88
   */
  auditStatus?: number;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * SampleValue
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The signature.
   * 
   * @example
   * SampleValueSampleValue
   */
  signName?: string;
  /**
   * @remarks
   * The template code.
   * 
   * @example
   * SampleValueSampleValueSampleValue
   */
  templateCode?: string;
  /**
   * @remarks
   * The template content.
   * 
   * @example
   * SampleValueSampleValueSampleValue
   */
  templateContent?: string;
  /**
   * @remarks
   * The template name.
   * 
   * @example
   * SampleValue
   */
  templateName?: string;
  /**
   * @remarks
   * The template tag.
   */
  templateTag?: GetSmsTemplateListResponseBodyDataListTemplateTag[];
  /**
   * @remarks
   * The templatetype.
   * 
   * @example
   * 43
   */
  templateType?: number;
  /**
   * @remarks
   * The list of template usable statuses.
   */
  usableStateList?: string[];
  /**
   * @remarks
   * The ticket ID.
   * 
   * @example
   * SampleValueSampleValue
   */
  workOrderId?: string;
  static names(): { [key: string]: string } {
    return {
      auditStatus: 'AuditStatus',
      gmtCreate: 'GmtCreate',
      signName: 'SignName',
      templateCode: 'TemplateCode',
      templateContent: 'TemplateContent',
      templateName: 'TemplateName',
      templateTag: 'TemplateTag',
      templateType: 'TemplateType',
      usableStateList: 'UsableStateList',
      workOrderId: 'WorkOrderId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      auditStatus: 'number',
      gmtCreate: 'string',
      signName: 'string',
      templateCode: 'string',
      templateContent: 'string',
      templateName: 'string',
      templateTag: { 'type': 'array', 'itemType': GetSmsTemplateListResponseBodyDataListTemplateTag },
      templateType: 'number',
      usableStateList: { 'type': 'array', 'itemType': 'string' },
      workOrderId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.templateTag)) {
      $dara.Model.validateArray(this.templateTag);
    }
    if(Array.isArray(this.usableStateList)) {
      $dara.Model.validateArray(this.usableStateList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSmsTemplateListResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of data that meets the filter conditions.
   */
  list?: GetSmsTemplateListResponseBodyDataList[];
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 97
   */
  pageNo?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 78
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 64
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      list: 'List',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      list: { 'type': 'array', 'itemType': GetSmsTemplateListResponseBodyDataList },
      pageNo: 'number',
      pageSize: 'number',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.list)) {
      $dara.Model.validateArray(this.list);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSmsTemplateListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details about the access denial. This field is returned only when a RAM permission verification fails.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The request status code. Valid values:
   * 
   * * OK: The request was successful.
   * * For other error codes, refer to the **Error codes** section of this topic or [API error codes](https://help.aliyun.com/document_detail/101346.html).
   * 
   * @example
   * SampleValueSampleValue
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   */
  data?: GetSmsTemplateListResponseBodyData;
  /**
   * @remarks
   * The error message. This field is returned only when an error occurs.
   * 
   * @example
   * SampleValueSampleValue
   */
  message?: string;
  /**
   * @remarks
   * The request ID. Alibaba Cloud generates a unique identifier for each request. You can use the request ID to troubleshoot issues.
   * 
   * @example
   * SampleValue
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the API call was successful. Valid values:
   * 
   * - **true**: The call was successful.
   * 
   * - **false**: The call failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      code: 'string',
      data: GetSmsTemplateListResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

