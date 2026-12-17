// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class LeadsListResponseBodyDataData extends $dara.Model {
  /**
   * @remarks
   * The ID of the assigned employee.
   * 
   * @example
   * 123231
   */
  assignedEmpId?: string;
  /**
   * @remarks
   * The name of the assigned employee.
   * 
   * @example
   * 张三
   */
  assignedEmpName?: string;
  /**
   * @remarks
   * The account association type.
   * 
   * @example
   * 1
   */
  businessRelationType?: number;
  /**
   * @remarks
   * The name of the customer.
   * 
   * @example
   * XXX科技有限公司
   */
  customerName?: string;
  /**
   * @remarks
   * The creation time. The value is a timestamp in milliseconds.
   * 
   * @example
   * 1556529050000
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The last operation time. The value is a timestamp in milliseconds.
   * 
   * @example
   * 1556529050000
   */
  gmtLastOperate?: number;
  /**
   * @remarks
   * The protection period expiration time. The value is a timestamp in milliseconds.
   * 
   * @example
   * 1556529050000
   */
  gmtProtectionEnd?: number;
  /**
   * @remarks
   * The primary key ID of the lead.
   * 
   * @example
   * 45
   */
  id?: number;
  /**
   * @remarks
   * The name of the lead.
   * 
   * @example
   * MaaS-近30天在百炼有较多调用次数-企业
   */
  leadsName?: string;
  /**
   * @remarks
   * The lead status. Valid values: 1 = Pending, 2 = Following up, 3 = Not interested, 4 = Interested, 5 = Expired.
   * 
   * @example
   * 1
   */
  leadsStatus?: number;
  /**
   * @remarks
   * The tag of the lead.
   * 
   * @example
   * maas
   */
  leadsTag?: string;
  /**
   * @remarks
   * The type of the lead.
   * 
   * @example
   * 1
   */
  leadsType?: number;
  /**
   * @remarks
   * The name of the last operator.
   * 
   * @example
   * 张三
   */
  operatorName?: string;
  /**
   * @remarks
   * The reason for recommendation.
   * 
   * @example
   * 客户为公海未关联企业，近30天有百炼平Qwen系列模型调用，请跟进客户MaaS相关需求
   */
  recommendReason?: string;
  /**
   * @remarks
   * The number of reports.
   * 
   * @example
   * 1
   */
  reportCount?: number;
  /**
   * @remarks
   * The number of successful reports.
   * 
   * @example
   * 1
   */
  reportSuccessCount?: number;
  static names(): { [key: string]: string } {
    return {
      assignedEmpId: 'AssignedEmpId',
      assignedEmpName: 'AssignedEmpName',
      businessRelationType: 'BusinessRelationType',
      customerName: 'CustomerName',
      gmtCreate: 'GmtCreate',
      gmtLastOperate: 'GmtLastOperate',
      gmtProtectionEnd: 'GmtProtectionEnd',
      id: 'Id',
      leadsName: 'LeadsName',
      leadsStatus: 'LeadsStatus',
      leadsTag: 'LeadsTag',
      leadsType: 'LeadsType',
      operatorName: 'OperatorName',
      recommendReason: 'RecommendReason',
      reportCount: 'ReportCount',
      reportSuccessCount: 'ReportSuccessCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assignedEmpId: 'string',
      assignedEmpName: 'string',
      businessRelationType: 'number',
      customerName: 'string',
      gmtCreate: 'number',
      gmtLastOperate: 'number',
      gmtProtectionEnd: 'number',
      id: 'number',
      leadsName: 'string',
      leadsStatus: 'number',
      leadsTag: 'string',
      leadsType: 'number',
      operatorName: 'string',
      recommendReason: 'string',
      reportCount: 'number',
      reportSuccessCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class LeadsListResponseBodyDataPageInfo extends $dara.Model {
  /**
   * @remarks
   * The current page number.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 20
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      page: 'Page',
      pageSize: 'PageSize',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      page: 'number',
      pageSize: 'number',
      total: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class LeadsListResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The detailed information about access denial returned by the POP API when RAM permissions are insufficient.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   * 
   * @example
   * []
   */
  data?: LeadsListResponseBodyDataData[];
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The message.
   * 
   * @example
   * SUCCESS
   */
  message?: string;
  /**
   * @remarks
   * The message, same as Message.
   * 
   * @example
   * SUCCESS
   */
  msg?: string;
  /**
   * @remarks
   * The next page cursor for cursor-based pagination. An empty value indicates that all data has been retrieved.
   */
  nextToken?: string;
  /**
   * @remarks
   * The pagination information.
   * 
   * @example
   * {}
   */
  pageInfo?: LeadsListResponseBodyDataPageInfo;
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
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9C14ADFE-DF0A-54D4-8BD5-45D0839246B4
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 16
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      msg: 'Msg',
      nextToken: 'NextToken',
      pageInfo: 'PageInfo',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      code: 'string',
      data: { 'type': 'array', 'itemType': LeadsListResponseBodyDataData },
      httpStatusCode: 'number',
      message: 'string',
      msg: 'string',
      nextToken: 'string',
      pageInfo: LeadsListResponseBodyDataPageInfo,
      pageNo: 'number',
      pageSize: 'number',
      requestId: 'string',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class LeadsListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed information about access denial returned by the POP API when RAM permissions are insufficient.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   * 
   * @example
   * {}
   */
  data?: LeadsListResponseBodyData;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The message.
   * 
   * @example
   * SUCCESS
   */
  message?: string;
  /**
   * @remarks
   * The message, same as Message.
   * 
   * @example
   * SUCCESS
   */
  msg?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 01A1239A-7A52-5746-B35C-5A1AD304F2D7
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      msg: 'Msg',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      code: 'string',
      data: LeadsListResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
      msg: 'string',
      requestId: 'string',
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

