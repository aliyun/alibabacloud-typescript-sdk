// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class LeadsReportRecordsResponseBodyDataData extends $dara.Model {
  /**
   * @remarks
   * The name of the contact.
   * 
   * @example
   * Zhang San
   */
  contactName?: string;
  /**
   * @remarks
   * The UID of the customer.
   * 
   * @example
   * 123432765843
   */
  endUserUid?: number;
  /**
   * @remarks
   * The time when the record was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1655951601000
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The ID of the registration record.
   * 
   * @example
   * 287434
   */
  id?: number;
  /**
   * @remarks
   * The mobile phone number. The number is masked, such as 138****5678.
   * 
   * @example
   * 138****5678
   */
  mobile?: string;
  /**
   * @remarks
   * The name of the customer.
   * 
   * @example
   * XXX Technology Co., Ltd
   */
  name?: string;
  /**
   * @remarks
   * The name of the most recent operator. If the operation is performed by the Alibaba Cloud account, the logon name of the Alibaba Cloud account is returned. If the operation is performed by a RAM user, the logon name of the RAM user is returned.
   * 
   * @example
   * finance@cathay-ins.com.cn
   */
  operatorName?: string;
  /**
   * @remarks
   * The remarks.
   * 
   * @example
   * Communicated
   */
  remarks?: string;
  /**
   * @remarks
   * The registration status. Valid values:
   * - 1: Registration succeeded.
   * - 2: Registration expired.
   * - 3: Association succeeded.
   * 
   * @example
   * 3
   */
  reportStatus?: number;
  static names(): { [key: string]: string } {
    return {
      contactName: 'ContactName',
      endUserUid: 'EndUserUid',
      gmtCreate: 'GmtCreate',
      id: 'Id',
      mobile: 'Mobile',
      name: 'Name',
      operatorName: 'OperatorName',
      remarks: 'Remarks',
      reportStatus: 'ReportStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contactName: 'string',
      endUserUid: 'number',
      gmtCreate: 'number',
      id: 'number',
      mobile: 'string',
      name: 'string',
      operatorName: 'string',
      remarks: 'string',
      reportStatus: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class LeadsReportRecordsResponseBodyDataPageInfo extends $dara.Model {
  /**
   * @remarks
   * The current page number.
   */
  page?: number;
  /**
   * @remarks
   * The number of entries per page.
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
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

export class LeadsReportRecordsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The details about the access denial when the RAM user does not have the required permissions.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The status code of the returned result. A value of 200 indicates success.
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
  data?: LeadsReportRecordsResponseBodyDataData[];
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
   * The prompt message.
   * 
   * @example
   * Success
   */
  message?: string;
  msg?: string;
  /**
   * @remarks
   * The next token for cursor-based pagination. An empty value indicates that all data has been read.
   */
  nextToken?: string;
  /**
   * @remarks
   * The pagination information compatible with the legacy fenxiao-service API.
   */
  pageInfo?: LeadsReportRecordsResponseBodyDataPageInfo;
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
   * 28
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
      data: { 'type': 'array', 'itemType': LeadsReportRecordsResponseBodyDataData },
      httpStatusCode: 'number',
      message: 'string',
      msg: 'string',
      nextToken: 'string',
      pageInfo: LeadsReportRecordsResponseBodyDataPageInfo,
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

export class LeadsReportRecordsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details about the access denial when the RAM user does not have the required permissions.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The status code of the returned result. A value of 200 indicates success.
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
  data?: LeadsReportRecordsResponseBodyData;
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
   * The prompt message.
   * 
   * @example
   * Success
   */
  message?: string;
  /**
   * @remarks
   * The prompt message.
   */
  msg?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 01A17600-7205-5CCF-90FE-6C8CA3064A22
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
      data: LeadsReportRecordsResponseBodyData,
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

