// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAntiBruteForceRulesResponseBodyPageInfo extends $dara.Model {
  /**
   * @remarks
   * The number of entries displayed on the current page during paging in a paged query.
   * 
   * @example
   * 2
   */
  count?: number;
  /**
   * @remarks
   * The current page number during paging in a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The maximum number of entries displayed per page during paging in a paged query.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of created rules against brute-force attacks.
   * 
   * @example
   * 2
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      currentPage: 'number',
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

export class DescribeAntiBruteForceRulesResponseBodyRulesProtocolType extends $dara.Model {
  /**
   * @remarks
   * The blocking mode for RDP. Valid values:
   *   - **on**: Enabled.
   *   - **off**: Disabled.
   * 
   * @example
   * on
   */
  rdp?: string;
  /**
   * @remarks
   * The blocking mode for SQL Server. Valid values:
   *   - **on**: Enabled.
   *   - **off**: Disabled.
   * 
   * @example
   * off
   */
  sqlServer?: string;
  /**
   * @remarks
   * The blocking mode for SSH. Valid values:
   *   - **on**: Enabled.
   *   - **off**: Disabled.
   * 
   * @example
   * on
   */
  ssh?: string;
  static names(): { [key: string]: string } {
    return {
      rdp: 'Rdp',
      sqlServer: 'SqlServer',
      ssh: 'Ssh',
    };
  }

  static types(): { [key: string]: any } {
    return {
      rdp: 'string',
      sqlServer: 'string',
      ssh: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAntiBruteForceRulesResponseBodyRules extends $dara.Model {
  /**
   * @remarks
   * The UNIX timestamp when the rule against brute-force attacks was created. Unit: milliseconds.
   * 
   * @example
   * 1669800181000
   */
  createTimestamp?: number;
  /**
   * @remarks
   * Specifies whether the current rule is the default rule. Valid values:
   * - **true**: The rule is the default rule.
   * - **false**: The rule is not the default rule.
   * 
   * > The rule against brute-force attacks set in Settings as the default rule applies to all servers to which no defense rules are added.
   * 
   * @example
   * true
   */
  defaultRule?: boolean;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated and can be ignored.
   * 
   * @example
   * false
   * 
   * @deprecated
   */
  enableSmartRule?: boolean;
  /**
   * @remarks
   * The threshold for the number of failed logon attempts that triggers the defense rule against brute-force attacks.
   * 
   * @example
   * 15
   */
  failCount?: number;
  /**
   * @remarks
   * The period of time during which the IP address of the attacker is disabled after the defense rule against brute-force attacks takes effect. Unit: minutes.
   * 
   * @example
   * 360
   */
  forbiddenTime?: number;
  /**
   * @remarks
   * The ID of the defense rule against brute-force attacks.
   * 
   * @example
   * 1629
   */
  id?: number;
  /**
   * @remarks
   * The number of servers configured with the defense rule against brute-force attacks.
   * 
   * @example
   * 3
   */
  machineCount?: number;
  /**
   * @remarks
   * The name of the defense rule against brute-force attacks.
   * 
   * @example
   * AntiBruteForceRule01
   */
  name?: string;
  /**
   * @remarks
   * The protocol types that the rule against brute-force attacks supports blocking.
   */
  protocolType?: DescribeAntiBruteForceRulesResponseBodyRulesProtocolType;
  /**
   * @remarks
   * The time threshold for the defense rule against brute-force attacks to take effect. Unit: minutes. For example, if **span** is 10, it indicates that if the number of failed logon attempts exceeds the threshold in Settings within 10 minutes, the rule against brute-force attacks takes effect and blocks logons for the specified period of time.
   * 
   * @example
   * 10
   */
  span?: number;
  /**
   * @remarks
   * The list of UUIDs of the servers configured with the defense rule against brute-force attacks.
   */
  uuidList?: string[];
  static names(): { [key: string]: string } {
    return {
      createTimestamp: 'CreateTimestamp',
      defaultRule: 'DefaultRule',
      enableSmartRule: 'EnableSmartRule',
      failCount: 'FailCount',
      forbiddenTime: 'ForbiddenTime',
      id: 'Id',
      machineCount: 'MachineCount',
      name: 'Name',
      protocolType: 'ProtocolType',
      span: 'Span',
      uuidList: 'UuidList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTimestamp: 'number',
      defaultRule: 'boolean',
      enableSmartRule: 'boolean',
      failCount: 'number',
      forbiddenTime: 'number',
      id: 'number',
      machineCount: 'number',
      name: 'string',
      protocolType: DescribeAntiBruteForceRulesResponseBodyRulesProtocolType,
      span: 'number',
      uuidList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(this.protocolType && typeof (this.protocolType as any).validate === 'function') {
      (this.protocolType as any).validate();
    }
    if(Array.isArray(this.uuidList)) {
      $dara.Model.validateArray(this.uuidList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAntiBruteForceRulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination information of the query results.
   */
  pageInfo?: DescribeAntiBruteForceRulesResponseBodyPageInfo;
  /**
   * @remarks
   * The ID of the request, which is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot issues.
   * 
   * @example
   * 4E5BFDCF-B9DD-430D-9DA4-151BCB581C9D
   */
  requestId?: string;
  /**
   * @remarks
   * The list of details of rules against brute-force attacks.
   */
  rules?: DescribeAntiBruteForceRulesResponseBodyRules[];
  static names(): { [key: string]: string } {
    return {
      pageInfo: 'PageInfo',
      requestId: 'RequestId',
      rules: 'Rules',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageInfo: DescribeAntiBruteForceRulesResponseBodyPageInfo,
      requestId: 'string',
      rules: { 'type': 'array', 'itemType': DescribeAntiBruteForceRulesResponseBodyRules },
    };
  }

  validate() {
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    if(Array.isArray(this.rules)) {
      $dara.Model.validateArray(this.rules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

