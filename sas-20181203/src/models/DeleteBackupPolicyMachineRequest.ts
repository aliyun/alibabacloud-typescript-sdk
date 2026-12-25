// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteBackupPolicyMachineRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the anti-ransomware backup policy.
   * > You can call the [DescribeBackupPolicies](~~DescribeBackupPolicies~~) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 11
   */
  policyId?: number;
  /**
   * @remarks
   * The version of the policy. Valid values:
   * - **1.0.0**
   * - **2.0.0**
   * > You can call the [DescribeBackupPolicies](~~DescribeBackupPolicies~~) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 2.0.0
   */
  policyVersion?: string;
  /**
   * @remarks
   * The ID of the resource folder member accounts (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The UUID of the server protected by the anti-ransomware backup policy.
   * 
   * > `UuidList` and `UUID` cannot both be empty.
   * 
   * @example
   * 083036e9-8411-4a9d-83af-9acbd****
   */
  uuid?: string;
  /**
   * @remarks
   * The UUIDs of the servers protected by the anti-ransomware backup policy.
   * 
   * > `UuidList` and `UUID` cannot both be empty.
   */
  uuidList?: string[];
  static names(): { [key: string]: string } {
    return {
      policyId: 'PolicyId',
      policyVersion: 'PolicyVersion',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      uuid: 'Uuid',
      uuidList: 'UuidList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      policyId: 'number',
      policyVersion: 'string',
      resourceDirectoryAccountId: 'number',
      uuid: 'string',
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

