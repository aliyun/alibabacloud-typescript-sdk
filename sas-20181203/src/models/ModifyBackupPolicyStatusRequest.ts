// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyBackupPolicyStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the protection policy to start or shutdown.
   * 
   * This parameter is required.
   * 
   * @example
   * 30490
   */
  id?: number;
  /**
   * @remarks
   * The version of the policy to enable or disable. Set the value to **2.0.0**, which indicates that the version of the policy to enable or disable is 2.0.0.
   * 
   * @example
   * 2.0.0
   * 
   * @deprecated
   */
  policyVersion?: string;
  /**
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * Specifies whether to enable or disable the protection policy. Valid values:
   * 
   * - **enabled**: enables the protection policy. After the policy is enabled, the anti-ransomware feature protects your server data by backing up data on specified servers based on the protection policy.
   * - **disabled**: disables the protection policy. After the policy is disabled, running backup nodes are stopped.
   * 
   * > Backup nodes consume network bandwidth when you execute them. We recommend that you enable the policy and execute data backup nodes during off-peak hours.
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

