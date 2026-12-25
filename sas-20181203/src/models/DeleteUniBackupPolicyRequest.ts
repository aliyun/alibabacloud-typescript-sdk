// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteUniBackupPolicyRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the database anti-ransomware backup policy. You can call the [DescribeUniBackupPolicies](~~DescribeUniBackupPolicies~~) operation to query the value of this parameter. This parameter and the **PolicyIds** parameter cannot both be empty.
   * 
   * @example
   * 123
   */
  policyId?: number;
  /**
   * @remarks
   * The IDs of the database anti-ransomware backup policies. You can call the [DescribeUniBackupPolicies](~~DescribeUniBackupPolicies~~) operation to query the value of this parameter. This parameter and the **PolicyId** parameter cannot both be empty.
   * 
   * @example
   * 123,124
   */
  policyIds?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to retrieve this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      policyId: 'PolicyId',
      policyIds: 'PolicyIds',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      policyId: 'number',
      policyIds: 'string',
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

