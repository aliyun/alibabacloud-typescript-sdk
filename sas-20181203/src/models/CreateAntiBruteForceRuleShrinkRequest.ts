// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAntiBruteForceRuleShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the anti-brute-force rule is set as the default rule. Valid values:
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
   * Specifies the threshold for the number of account logon failures. Unit: times. Valid values: 2, 3, 4, 5, 10, 50, 80, and 100.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  failCount?: number;
  /**
   * @remarks
   * Specifies the duration for which an account is prohibited from logging on, in minutes. Valid values:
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
   * The name of the anti-brute-force rule.
   * 
   * This parameter is required.
   * 
   * @example
   * TestAntiBruteForceRule
   */
  name?: string;
  /**
   * @remarks
   * The protocol types supported for interception by the anti-brute-force rule.
   */
  protocolTypeShrink?: string;
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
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
   * 192.168.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * Specifies the time threshold for failed account logons, in minutes. Valid values:
   * 
   * - **1**: 1 minute
   * - **2**: 2 minutes
   * - **5**: 5 minutes
   * - **10**: 10 minutes
   * - **15**: 15 minutes
   * 
   * > The Span, FailCount, and ForbiddenTime parameters combine to form an anti-brute-force rule. This rule specifies that if the number of failed account logons exceeds the specified threshold within the specified time span, the account is prohibited from logging on for the specified duration.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  span?: number;
  /**
   * @remarks
   * The array of UUIDs of the servers to which the anti-brute-force rule applies.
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
      protocolTypeShrink: 'ProtocolType',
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
      protocolTypeShrink: 'string',
      resourceDirectoryAccountId: 'number',
      resourceOwnerId: 'number',
      sourceIp: 'string',
      span: 'number',
      uuidList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.uuidList)) {
      $dara.Model.validateArray(this.uuidList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

