// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePropertyUserDetailResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of account asset fingerprint entries returned on the current page.
   * 
   * @example
   * 1
   */
  count?: number;
  /**
   * @remarks
   * The page number of the current page in a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The NextToken value returned when the NextToken method is used.
   * 
   * @example
   * B604532DEF982B875E8360A6EFA3B***
   */
  nextToken?: string;
  /**
   * @remarks
   * The number of account Asset Fingerprints returned on each page in a paged query. Default value: **10**, which indicates that 10 account Asset Fingerprints are returned on each page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of account asset fingerprint entries returned.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      nextToken: 'NextToken',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
      nextToken: 'string',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePropertyUserDetailResponseBodyPropertys extends $dara.Model {
  /**
   * @remarks
   * The expiration time of the account. A value of **never** indicates that the account never expires. The date is in the yyyy-MM-dd HH:mm:ss format. A value of **N/A** indicates that the expiration information is not collected. Other unrecognized special values are returned as they are.
   * 
   * @example
   * never
   */
  accountsExpirationDate?: string;
  /**
   * @remarks
   * The UNIX timestamp of the latest scan for the Asset Fingerprints. Unit: milliseconds.
   * 
   * @example
   * 1649149566000
   */
  createTimestamp?: number;
  /**
   * @remarks
   * The details of the user groups to which the queried account belongs.
   */
  groupNames?: string[];
  /**
   * @remarks
   * The instance ID of the server.
   * 
   * @example
   * i-hp35tftuh52wbp1g****
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the server instance.
   * 
   * @example
   * hc-host-****
   */
  instanceName?: string;
  /**
   * @remarks
   * The public IP address of the server.
   * 
   * @example
   * 192.168.XX.XX
   */
  internetIp?: string;
  /**
   * @remarks
   * The private IP address of the server.
   * 
   * @example
   * 100.104.XX.XX
   */
  intranetIp?: string;
  /**
   * @remarks
   * The list of IP addresses of the server.
   * 
   * @example
   * 192.168.XX.XX
   */
  ip?: string;
  /**
   * @remarks
   * Specifies whether the account is an interactive logon account. Valid values:
   * 
   * - **0**: no
   * - **1**: yes
   * 
   * @example
   * 0
   */
  isCouldLogin?: number;
  /**
   * @remarks
   * Specifies whether the password has expired. Valid values:
   * 
   * - **0**: expired
   * - **1**: not expired
   * 
   * @example
   * 1
   */
  isPasswdExpired?: number;
  /**
   * @remarks
   * Specifies whether the password is locked. Valid values:
   * 
   * - **0**: locked
   * - **1**: not locked
   * 
   * @example
   * 1
   */
  isPasswdLocked?: number;
  /**
   * @remarks
   * Specifies whether the account has root permissions. Valid values:
   * 
   * - **0**: no
   * - **1**: yes
   * 
   * @example
   * 0
   */
  isRoot?: string;
  /**
   * @remarks
   * Specifies whether the account is a sudo account. Valid values:
   * 
   * - **0**: no
   * - **1**: yes
   * 
   * @example
   * 0
   */
  isSudoer?: number;
  /**
   * @remarks
   * Specifies whether the user has expired. Valid values:
   * 
   * - **0**: expired
   * - **1**: not expired
   * 
   * @example
   * 1
   */
  isUserExpired?: number;
  /**
   * @remarks
   * The source IP address of the last logon to the account.
   * 
   * @example
   * 192.168.XX.XX
   */
  lastLoginIp?: string;
  /**
   * @remarks
   * The last logon time of the account. The time is in the YYYY-MM-DD HH:mm:ss format.
   * 
   * @example
   * 2022-04-04 18:07:06
   */
  lastLoginTime?: string;
  /**
   * @remarks
   * The timestamp of the last logon to the account. Unit: milliseconds.
   * 
   * @example
   * 1649066826000
   */
  lastLoginTimeDt?: number;
  /**
   * @remarks
   * The timestamp of the last logon to the account. Unit: milliseconds.
   * 
   * @example
   * 1649066826000
   */
  lastLoginTimestamp?: number;
  /**
   * @remarks
   * The expiration time of the account password. A value of **never** indicates that the password never expires. The date is in the yyyy-MM-dd HH:mm:ss format. A value of **N/A** indicates that the expiration information is not collected. Other unrecognized special values are returned as they are.
   * 
   * @example
   * never
   */
  passwordExpirationDate?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated and can be ignored.
   * 
   * @example
   * Deprecated
   */
  status?: string;
  /**
   * @remarks
   * The name of the account.
   * 
   * @example
   * bin
   */
  user?: string;
  /**
   * @remarks
   * The UUID of the server.
   * 
   * @example
   * 162eb349-c2d9-4f8b-805c-75b43d4c****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      accountsExpirationDate: 'AccountsExpirationDate',
      createTimestamp: 'CreateTimestamp',
      groupNames: 'GroupNames',
      instanceId: 'InstanceId',
      instanceName: 'InstanceName',
      internetIp: 'InternetIp',
      intranetIp: 'IntranetIp',
      ip: 'Ip',
      isCouldLogin: 'IsCouldLogin',
      isPasswdExpired: 'IsPasswdExpired',
      isPasswdLocked: 'IsPasswdLocked',
      isRoot: 'IsRoot',
      isSudoer: 'IsSudoer',
      isUserExpired: 'IsUserExpired',
      lastLoginIp: 'LastLoginIp',
      lastLoginTime: 'LastLoginTime',
      lastLoginTimeDt: 'LastLoginTimeDt',
      lastLoginTimestamp: 'LastLoginTimestamp',
      passwordExpirationDate: 'PasswordExpirationDate',
      status: 'Status',
      user: 'User',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountsExpirationDate: 'string',
      createTimestamp: 'number',
      groupNames: { 'type': 'array', 'itemType': 'string' },
      instanceId: 'string',
      instanceName: 'string',
      internetIp: 'string',
      intranetIp: 'string',
      ip: 'string',
      isCouldLogin: 'number',
      isPasswdExpired: 'number',
      isPasswdLocked: 'number',
      isRoot: 'string',
      isSudoer: 'number',
      isUserExpired: 'number',
      lastLoginIp: 'string',
      lastLoginTime: 'string',
      lastLoginTimeDt: 'number',
      lastLoginTimestamp: 'number',
      passwordExpirationDate: 'string',
      status: 'string',
      user: 'string',
      uuid: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.groupNames)) {
      $dara.Model.validateArray(this.groupNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePropertyUserDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination information of the query results.
   */
  pageInfo?: DescribePropertyUserDetailResponseBodyPageInfo;
  /**
   * @remarks
   * The details of the queried account asset fingerprints.
   */
  propertys?: DescribePropertyUserDetailResponseBodyPropertys[];
  /**
   * @remarks
   * The ID of the request. The ID is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot issues.
   * 
   * @example
   * 33A71BE3-2CC2-14CB-B460-33A1DD82953A
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      pageInfo: 'PageInfo',
      propertys: 'Propertys',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageInfo: DescribePropertyUserDetailResponseBodyPageInfo,
      propertys: { 'type': 'array', 'itemType': DescribePropertyUserDetailResponseBodyPropertys },
      requestId: 'string',
    };
  }

  validate() {
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    if(Array.isArray(this.propertys)) {
      $dara.Model.validateArray(this.propertys);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

