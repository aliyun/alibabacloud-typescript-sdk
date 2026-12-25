// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InstallUniBackupAgentRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the database anti-ransomware backup policy.
   * > You can call the [DescribeUniBackupPolicies](~~DescribeUniBackupPolicies~~) operation to query the value of this parameter.
   * 
   * Before the call, use DescribeUniBackupPolicies to verify that AgentStatus is not INSTALLING. If it is INSTALLING, wait for the current installation to complete before calling this operation.
   * 
   * Before obtaining a valid PolicyId, you must first install the Security Center agent on the ECS instance, complete database discovery or manual registration, and then create a backup policy by calling CreateUniBackupPolicy.
   * 
   * This parameter is required.
   * 
   * @example
   * 123
   */
  policyId?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to query the value of this parameter.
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
      policyId: 'number',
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

