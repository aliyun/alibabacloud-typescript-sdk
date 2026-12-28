// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeUniBackupPolicyDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the database anti-ransomware backup policy.
   * > You can call the [DescribeUniBackupPolicies](~~DescribeUniBackupPolicies~~) operation to obtain this parameter.
   * 
   * If DescribeUniBackupPolicies returns an empty list, activate the anti-ransomware feature of Security Center first. Make sure that the Security Center agent is installed on the ECS instance and the database is discovered. Then, call CreateUniBackupPolicy to create a backup policy.
   * 
   * This parameter is required.
   * 
   * @example
   * 123
   */
  policyId?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      policyId: 'PolicyId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      policyId: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

