// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyAntiBruteForceRuleRequestProtocolType extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to modify the Remote Desktop Protocol (RDP) blocking method. Default value: on. Valid values:
   *   - **on**: Enabled.
   *   - **off**: Disabled.
   * 
   * @example
   * on
   */
  rdp?: string;
  /**
   * @remarks
   * Specifies whether to modify the SQL Server blocking method. Default value: off. Valid values:
   *   - **on**: Enabled.
   *   - **off**: Disabled.
   * 
   * @example
   * off
   */
  sqlServer?: string;
  /**
   * @remarks
   * Specifies whether to modify the SSH blocking method. Default value: on. Valid values:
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

export class ModifyAntiBruteForceRuleRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the added defense rule against brute-force attacks is set as the default policy in Settings. Valid values:
   * 
   * - **true**: Sets the rule as the default policy.
   * 
   * - **false**: Does not set the rule as the default policy.
   * 
   * @example
   * true
   */
  defaultRule?: boolean;
  /**
   * @remarks
   * The threshold for the number of logon failures. Valid values:
   * 
   * - **2**: 2 times
   * - **3**: 3 times
   * - **4**: 4 times
   * - **5**: 5 times
   * - **10**: 10 times
   * - **50**: 50 times
   * - **80**: 80 times
   * - **100**: 100 times
   * 
   * @example
   * 10
   */
  failCount?: number;
  /**
   * @remarks
   * The duration for which logons are prohibited, in minutes. Valid values:
   * 
   * - **5**: 5 minutes
   * - **15**: 15 minutes
   * - **30**: 30 minutes
   * - **60**: 1 hour
   * - **120**: 2 hours
   * - **360**: 6 hours
   * - **720**: 12 hours
   * - **1440**: 24 hours
   * - **10080**: 7 days
   * - **52560000**: permanent (100 years)
   * 
   * @example
   * 5
   */
  forbiddenTime?: number;
  /**
   * @remarks
   * The ID of the defense rule against brute-force attacks.
   * 
   * This parameter is required.
   * 
   * @example
   * 65778
   */
  id?: number;
  /**
   * @remarks
   * The name of the defense rule against brute-force attacks.
   * 
   * @example
   * TestRule
   */
  name?: string;
  /**
   * @remarks
   * The protocol types that the defense rule against brute-force attacks supports blocking.
   */
  protocolType?: ModifyAntiBruteForceRuleRequestProtocolType;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 1.2.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The time threshold for logon failures, in minutes. Valid values:
   * 
   * - **1**: 1 minute
   * - **2**: 2 minutes
   * - **5**: 5 minutes
   * - **10**: 10 minutes
   * - **15**: 15 minutes
   * 
   * @example
   * 1
   */
  span?: number;
  /**
   * @remarks
   * The list of servers to which the defense rule against brute-force attacks applies.
   */
  uuidList?: string[];
  static names(): { [key: string]: string } {
    return {
      defaultRule: 'DefaultRule',
      failCount: 'FailCount',
      forbiddenTime: 'ForbiddenTime',
      id: 'Id',
      name: 'Name',
      protocolType: 'ProtocolType',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      resourceOwnerId: 'ResourceOwnerId',
      sourceIp: 'SourceIp',
      span: 'Span',
      uuidList: 'UuidList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultRule: 'boolean',
      failCount: 'number',
      forbiddenTime: 'number',
      id: 'number',
      name: 'string',
      protocolType: ModifyAntiBruteForceRuleRequestProtocolType,
      resourceDirectoryAccountId: 'number',
      resourceOwnerId: 'number',
      sourceIp: 'string',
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

