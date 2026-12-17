// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class LeadsDetailResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the assigned employee.
   * 
   * @example
   * 12231
   */
  assignedEmpId?: string;
  /**
   * @remarks
   * The name of the assigned employee.
   * 
   * @example
   * Zhang San
   */
  assignedEmpName?: string;
  /**
   * @remarks
   * The customer CID.
   */
  cid?: number;
  /**
   * @remarks
   * The customer name.
   * 
   * @example
   * XXXX Co., Ltd
   */
  customerName?: string;
  /**
   * @remarks
   * The creation time. The value is a millisecond timestamp.
   * 
   * @example
   * 1556529050000
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The time of the last operation. The value is a millisecond timestamp.
   * 
   * @example
   * 1556529050000
   */
  gmtLastOperate?: number;
  /**
   * @remarks
   * The end time of the protection period. The value is a millisecond timestamp.
   * 
   * @example
   * 1556529050000
   */
  gmtProtectionEnd?: number;
  /**
   * @remarks
   * The lead ID.
   * 
   * @example
   * 1231
   */
  id?: number;
  /**
   * @remarks
   * The lead name.
   * 
   * @example
   * MaaS-Customers who called Qwen series models on Model Studio in the last 30 days-Enterprise
   */
  leadsName?: string;
  /**
   * @remarks
   * The lead status. Valid values: 1: Pending. 2: Following up. 3: No interest. 4: Interested. 5: Expired.
   * 
   * @example
   * 1
   */
  leadsStatus?: number;
  /**
   * @remarks
   * The lead tag.
   * 
   * @example
   * maas
   */
  leadsTag?: string;
  /**
   * @remarks
   * The lead type.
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
   * Zhang San
   */
  operatorName?: string;
  /**
   * @remarks
   * The recommendation reason.
   * 
   * @example
   * The customer is an unassociated enterprise in the public pool and has called Qwen series models on the Model Studio platform in the last 30 days. Follow up on the customer\"s MaaS-related requirements
   */
  recommendReason?: string;
  static names(): { [key: string]: string } {
    return {
      assignedEmpId: 'AssignedEmpId',
      assignedEmpName: 'AssignedEmpName',
      cid: 'Cid',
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
    };
  }

  static types(): { [key: string]: any } {
    return {
      assignedEmpId: 'string',
      assignedEmpName: 'string',
      cid: 'number',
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
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class LeadsDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed information about the access denial when RAM permissions are missing.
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
  data?: LeadsDetailResponseBodyData;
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
   * The message. This parameter is the same as Message.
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
   * 01A0FA67-A598-54F4-95F5-F57AE19E6D5C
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
      data: LeadsDetailResponseBodyData,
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

