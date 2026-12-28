// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyBackupPolicyStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the mitigation policy that you want to enable or disable.
   * 
   * This parameter is required.
   * 
   * @example
   * 30490
   */
  id?: number;
  /**
   * @remarks
   * The version of the policy that you want to enable or disable. Set the value to **2.0.0**, which indicates version 2.0.0.
   * 
   * @example
   * 2.0.0
   * 
   * @deprecated
   */
  policyVersion?: string;
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * Specifies whether to enable or disable the mitigation policy. Valid values:
   * 
   * - **enabled**: Enables the mitigation policy. After the policy is enabled, the anti-ransomware feature protects your server data by backing up data on specified servers based on the policy.
   * - **disabled**: Disables the mitigation policy. After the policy is disabled, running backup tasks are stopped.
   * 
   * > Executing backup tasks consumes network bandwidth. Enable the policy during off-peak hours to run data backup tasks.
   * 
   * This parameter is required.
   * 
   * @example
   * enabled
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      policyVersion: 'PolicyVersion',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      policyVersion: 'string',
      resourceDirectoryAccountId: 'number',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

