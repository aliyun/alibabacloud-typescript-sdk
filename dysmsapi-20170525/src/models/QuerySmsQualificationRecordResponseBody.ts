// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QuerySmsQualificationRecordResponseBodyDataList extends $dara.Model {
  /**
   * @remarks
   * The review remark.
   * 
   * @example
   * None
   */
  auditRemark?: string;
  /**
   * @remarks
   * The review time. The format is YYYY-MM-DD HH:mm:ss.
   * 
   * @example
   * 2024-12-26 17:29:04
   */
  auditTime?: string;
  /**
   * @remarks
   * The enterprise name.
   * 
   * @example
   * Alibaba Cloud Communication Co., Ltd
   */
  companyName?: string;
  /**
   * @remarks
   * The time when the qualification was created. The format is YYYY-MM-DD HH:mm:ss.
   * 
   * @example
   * 2025-02-20 11:59:30
   */
  createDate?: string;
  /**
   * @remarks
   * The qualification ID.
   * 
   * @example
   * 10000****
   */
  groupId?: number;
  /**
   * @remarks
   * The name of the legal representative.
   * 
   * @example
   * Li Hua
   */
  legalPersonName?: string;
  /**
   * @remarks
   * The qualification name.
   * 
   * @example
   * Alibaba Cloud Communication Co., Ltd. Li Hua
   */
  qualificationGroupName?: string;
  /**
   * @remarks
   * The review status. Valid values:
   * 
   * - INIT: Under review.
   * - NOT_PASS: Review failed. 
   * - PASS: Review passed.
   * - NOT_FINISH: Information to be supplemented.
   * - CANCEL: Withdrawn.
   * 
   * @example
   * INIT
   */
  stateName?: string;
  /**
   * @remarks
   * The purpose of the qualification application. Valid values:
   * 
   * - **true**: Self-use.
   * - **false**: Use by others.
   * 
   * @example
   * true
   */
  useBySelf?: string;
  /**
   * @remarks
   * The review ticket ID.
   * 
   * @example
   * 2001****
   */
  workOrderId?: number;
  static names(): { [key: string]: string } {
    return {
      auditRemark: 'AuditRemark',
      auditTime: 'AuditTime',
      companyName: 'CompanyName',
      createDate: 'CreateDate',
      groupId: 'GroupId',
      legalPersonName: 'LegalPersonName',
      qualificationGroupName: 'QualificationGroupName',
      stateName: 'StateName',
      useBySelf: 'UseBySelf',
      workOrderId: 'WorkOrderId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      auditRemark: 'string',
      auditTime: 'string',
      companyName: 'string',
      createDate: 'string',
      groupId: 'number',
      legalPersonName: 'string',
      qualificationGroupName: 'string',
      stateName: 'string',
      useBySelf: 'string',
      workOrderId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class QuerySmsQualificationRecordResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of data that meets the filter conditions.
   */
  list?: QuerySmsQualificationRecordResponseBodyDataList[];
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  pageNo?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 25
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
      list: { 'type': 'array', 'itemType': QuerySmsQualificationRecordResponseBodyDataList },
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

export class QuerySmsQualificationRecordResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the access denial.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The request status code.
   * 
   * * A return value of OK indicates that the request is successful.
   * * For other error codes, see the error code list in this topic or the [API error codes](https://help.aliyun.com/document_detail/101346.html) of the service.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The qualification verification list.
   */
  data?: QuerySmsQualificationRecordResponseBodyData;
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
   * The request ID.
   * 
   * @example
   * 25D5AFDE-8EBC-132E-8909-1FDC071DA
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the operation was successful. Valid values:
   * 
   * - **true**: The operation was successful.
   * - **false**: The operation failed.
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
      data: QuerySmsQualificationRecordResponseBodyData,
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

