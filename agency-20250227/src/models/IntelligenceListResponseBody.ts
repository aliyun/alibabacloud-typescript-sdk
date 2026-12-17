// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class IntelligenceListResponseBodyDataIntelligenceList extends $dara.Model {
  /**
   * @remarks
   * The account relation type. Valid values:
   * - 1: Cloud relation.
   * - 2: MaaS relation.
   * 
   * @example
   * 1
   */
  businessRelationType?: number;
  /**
   * @remarks
   * The customer name.
   * 
   * @example
   * XXX Co., Ltd
   */
  customerName?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-06-09 10:12:53
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The intelligence ID.
   * 
   * @example
   * 1819180
   */
  id?: number;
  /**
   * @remarks
   * The original intelligence ID in the intelligence system.
   */
  intelligenceId?: string;
  /**
   * @remarks
   * The intelligence name.
   * 
   * @example
   * Customers with insufficient MaaS-Qoder seats - Enterprise
   */
  intelligenceName?: string;
  /**
   * @remarks
   * The intelligence status. Valid values:
   * - 1: Unprocessed.
   * - 2: Following up.
   * - 3: Not interested.
   * - 4: Interested.
   * - 5: Invalid.
   * 
   * @example
   * 2
   */
  intelligenceStatus?: number;
  /**
   * @remarks
   * The intelligence type. Valid values:
   * - 1: Customer.
   * 
   * @example
   * 1
   */
  intelligenceType?: number;
  /**
   * @remarks
   * The recommendation reason.
   * 
   * @example
   * The customer has invoked the qwen3.8-max model in the last 7 days. Follow up on the MaaS opportunity for the customer
   */
  recommendReason?: string;
  /**
   * @remarks
   * The customer UID.
   * 
   * @example
   * 1816896780933758
   */
  uid?: number;
  static names(): { [key: string]: string } {
    return {
      businessRelationType: 'BusinessRelationType',
      customerName: 'CustomerName',
      gmtCreate: 'GmtCreate',
      id: 'Id',
      intelligenceId: 'IntelligenceId',
      intelligenceName: 'IntelligenceName',
      intelligenceStatus: 'IntelligenceStatus',
      intelligenceType: 'IntelligenceType',
      recommendReason: 'RecommendReason',
      uid: 'Uid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessRelationType: 'number',
      customerName: 'string',
      gmtCreate: 'string',
      id: 'number',
      intelligenceId: 'string',
      intelligenceName: 'string',
      intelligenceStatus: 'number',
      intelligenceType: 'number',
      recommendReason: 'string',
      uid: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class IntelligenceListResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The Alibaba Cloud logon name of the customer that corresponds to the UID.
   * 
   * @example
   * testdb_user
   */
  accountName?: string;
  /**
   * @remarks
   * The account relation type. Valid values:
   * - 1: Cloud relation.
   * - 2: MaaS relation.
   * 
   * @example
   * 1
   */
  businessRelationType?: number;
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
   * The names of the employees following up. Multiple names are separated by commas.
   * 
   * @example
   * abc
   */
  employeeAccountName?: string;
  /**
   * @remarks
   * The follow-up duration in business days. This value is calculated only when GroupStatus is 2. Otherwise, the value is null.
   * 
   * @example
   * 2
   */
  followDays?: number;
  /**
   * @remarks
   * The time when the group was created.
   * 
   * @example
   * 2026-05-07 10:27:46
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The group ID.
   * 
   * @example
   * 102927
   */
  groupId?: number;
  /**
   * @remarks
   * The group status. Valid values:
   * - 1: Unprocessed.
   * - 2: Following up.
   * - 3: Not interested.
   * - 4: Interested.
   * - 5: Invalid.
   * 
   * @example
   * 2
   */
  groupStatus?: number;
  /**
   * @remarks
   * The number of intelligence items in the group.
   * 
   * @example
   * 2
   */
  intelligenceCount?: number;
  /**
   * @remarks
   * The intelligence details in the group.
   * 
   * @example
   * []
   */
  intelligenceList?: IntelligenceListResponseBodyDataIntelligenceList[];
  /**
   * @remarks
   * The time of the latest intelligence item. This field is used for sorting the list.
   */
  latestIntelligenceTime?: string;
  /**
   * @remarks
   * The partner PK.
   * 
   * @example
   * 1235461276521
   */
  partnerPk?: number;
  /**
   * @remarks
   * The customer UID.
   * 
   * @example
   * 1647668856741998
   */
  uid?: number;
  static names(): { [key: string]: string } {
    return {
      accountName: 'AccountName',
      businessRelationType: 'BusinessRelationType',
      customerName: 'CustomerName',
      employeeAccountName: 'EmployeeAccountName',
      followDays: 'FollowDays',
      gmtCreate: 'GmtCreate',
      groupId: 'GroupId',
      groupStatus: 'GroupStatus',
      intelligenceCount: 'IntelligenceCount',
      intelligenceList: 'IntelligenceList',
      latestIntelligenceTime: 'LatestIntelligenceTime',
      partnerPk: 'PartnerPk',
      uid: 'Uid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountName: 'string',
      businessRelationType: 'number',
      customerName: 'string',
      employeeAccountName: 'string',
      followDays: 'number',
      gmtCreate: 'string',
      groupId: 'number',
      groupStatus: 'number',
      intelligenceCount: 'number',
      intelligenceList: { 'type': 'array', 'itemType': IntelligenceListResponseBodyDataIntelligenceList },
      latestIntelligenceTime: 'string',
      partnerPk: 'number',
      uid: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.intelligenceList)) {
      $dara.Model.validateArray(this.intelligenceList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class IntelligenceListResponseBodyPageInfo extends $dara.Model {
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

export class IntelligenceListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the access denial when the RAM user does not have the required permissions.
   * 
   * @example
   * None
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The error code. Valid values:
   * - 200: OK.
   * - 1109: System error.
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
  data?: IntelligenceListResponseBodyData[];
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
   * success
   */
  message?: string;
  msg?: string;
  /**
   * @remarks
   * The cursor for the next page. An empty value indicates that all data has been read.
   */
  nextToken?: string;
  /**
   * @remarks
   * The pagination information of the legacy API.
   */
  pageInfo?: IntelligenceListResponseBodyPageInfo;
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
   * 01A1570A-43FA-5120-844F-C1327E1392D8
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 10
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
      data: { 'type': 'array', 'itemType': IntelligenceListResponseBodyData },
      httpStatusCode: 'number',
      message: 'string',
      msg: 'string',
      nextToken: 'string',
      pageInfo: IntelligenceListResponseBodyPageInfo,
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

