// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAntiBruteForceRuleRequestProtocolType extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable RDP interception. Enabled by default. Valid values:
   *   - **on**: Enabled.
   *   - **off**: Disabled.
   * 
   * @example
   * on
   */
  rdp?: string;
  /**
   * @remarks
   * Specifies whether to enable SQL Server interception. Disabled by default. Valid values:
   *   - **on**: Enabled.
   *   - **off**: Disabled.
   * 
   * @example
   * off
   */
  sqlServer?: string;
  /**
   * @remarks
   * Specifies whether to enable SSH interception. Enabled by default. Valid values:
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

export class CreateAntiBruteForceRuleRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the protection rule against brute-force attacks is configured in the Settings as the default rule. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * > If an asset is not covered by other rules, the default rule is applied.
   * 
   * @example
   * true
   */
  defaultRule?: boolean;
  /**
   * @remarks
   * Specifies the threshold for the number of account logon failures. Unit: attempts. Valid values: 2, 3, 4, 5, 10, 50, 80, and 100.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  failCount?: number;
  /**
   * @remarks
   * Specifies the duration for which an account is blocked from logging on, in minutes. Valid values:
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
   * - **52560000**: Permanent (100 years)
   * 
   * This parameter is required.
   * 
   * @example
   * 5
   */
  forbiddenTime?: number;
  /**
   * @remarks
   * The name of the protection rule against brute-force attacks.
   * 
   * This parameter is required.
   * 
   * @example
   * TestAntiBruteForceRule
   */
  name?: string;
  /**
   * @remarks
   * The protocol types supported for interception by the protection rule against brute-force attacks.
   */
  protocolType?: CreateAntiBruteForceRuleRequestProtocolType;
  /**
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
   * 192.168.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The Settings for the time threshold when account logon failed, in minutes. Valid values:
   * 
   * - **1**: 1 minute
   * - **2**: 2 minutes
   * - **5**: 5 minutes
   * - **10**: 10 minutes
   * - **15**: 15 minutes
   * 
   * > The Span, FailCount, and ForbiddenTime parameters form an array that combines into a protection rule against brute-force attacks. This rule specifies that if an account exceeds the allowed number of times when account logon failed within a specified time span, the account is blocked from logging on for a specified duration.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  span?: number;
  /**
   * @remarks
   * The list of UUIDs of the servers to which the protection rule against brute-force attacks applies.
   * 
   * This parameter is required.
   */
  uuidList?: string[];
  static names(): { [key: string]: string } {
    return {
      defaultRule: 'DefaultRule',
      failCount: 'FailCount',
      forbiddenTime: 'ForbiddenTime',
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
      name: 'string',
      protocolType: CreateAntiBruteForceRuleRequestProtocolType,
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

