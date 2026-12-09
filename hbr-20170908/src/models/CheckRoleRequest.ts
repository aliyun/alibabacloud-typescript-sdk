// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckRoleRequest extends $dara.Model {
  /**
   * @remarks
   * The role type. Valid values:
   * - EcsRole: ECS resource access permissions.
   * - CsgRole: Cloud Storage Gateway backup permissions.
   * - NasRole: NAS backup permissions.
   * - OssRole: OSS backup permissions.
   * - UdmRole: ECS instance backup permissions.
   * - VMwareLocalRole: on-premises VMware virtual machine backup permissions.
   * - VMwareCloudRole: cloud VMware virtual machine backup permissions.
   * - EcsBackupRole: ECS backup permissions.
   * - OtsRole: OTS backup permissions.
   * - CrossAccountRole: cross-account backup permissions.
   * 
   * @example
   * OssRole
   */
  checkRoleType?: string;
  /**
   * @remarks
   * The name of the role created in the RAM of the source account for cross-account backups managed by the current account.
   * 
   * @example
   * BackupRole
   */
  crossAccountRoleName?: string;
  /**
   * @remarks
   * The ID of the source account for cross-account backups managed by the current account.
   * 
   * @example
   * 158975xxxxx4625
   */
  crossAccountUserId?: number;
  static names(): { [key: string]: string } {
    return {
      checkRoleType: 'CheckRoleType',
      crossAccountRoleName: 'CrossAccountRoleName',
      crossAccountUserId: 'CrossAccountUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkRoleType: 'string',
      crossAccountRoleName: 'string',
      crossAccountUserId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

