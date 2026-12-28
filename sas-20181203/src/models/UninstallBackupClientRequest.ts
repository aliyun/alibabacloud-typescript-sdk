// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UninstallBackupClientRequest extends $dara.Model {
  /**
   * @remarks
   * The version of the mitigation policies. You can call the [DescribeBackupPolicies](~~DescribeBackupPolicies~~) operation to query the version. Valid values:
   * 
   * - **1.0.0**: The version of the mitigation policies is 1.0.0.
   * - **2.0.0**: The version of the mitigation policies is 2.0.0.
   * 
   * This parameter is required.
   * 
   * @example
   * 2.0.0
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
   * The UUID of the server from which to uninstall the anti-ransomware client.
   * 
   * > UuidList.N and UUID cannot both be empty.
   * 
   * @example
   * D0D6E6E4-CB8C-4897-B852-46AEFDA0****
   */
  uuid?: string;
  /**
   * @remarks
   * The UUIDs of the servers from which to uninstall the anti-ransomware client.
   * 
   * > UuidList and UUID cannot both be empty.
   * 
   * @example
   * ["D0D6E6E4-CB8C-4897-B852-46AEFDA0****", "3bb30859-b3b5-4f28-868f-b0892c98****"]
   */
  uuidList?: string[];
  static names(): { [key: string]: string } {
    return {
      policyVersion: 'PolicyVersion',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      uuid: 'Uuid',
      uuidList: 'UuidList',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

