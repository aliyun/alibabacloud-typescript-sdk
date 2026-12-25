// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateRestoreJobRequest extends $dara.Model {
  /**
   * @remarks
   * The directories included in the recovered files. These directories are specified when the anti-ransomware protection policy is created and are the directories to be protected.
   * 
   * This parameter is required.
   * 
   * @example
   * ["root"]
   */
  includes?: string;
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * >You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The hash value of the snapshot.
   * >You can call the [DescribeSnapshots](~~DescribeSnapshots~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * d4b399edaad94b038e8f91873f19e3eae010ca30798fc36db3a164dd343f****
   */
  snapshotHash?: string;
  /**
   * @remarks
   * The ID of the snapshot to be restored.
   * >You can call the [DescribeSnapshots](~~DescribeSnapshots~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * s-00023dhaatxp18mh****
   */
  snapshotId?: string;
  /**
   * @remarks
   * The restoration version of the server data, which is the backup version.
   * >You can call the [DescribeSnapshots](~~DescribeSnapshots~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 165570544****
   */
  snapshotVersion?: string;
  /**
   * @remarks
   * The type of the data source. Valid values:
   * * **ECS_FILE**: backup snapshots of ECS files
   * * **File**: backup snapshots of local servers
   * 
   * @example
   * ECS_FILE
   */
  sourceType?: string;
  /**
   * @remarks
   * The restoration path.
   * 
   * This parameter is required.
   * 
   * @example
   * /root/testfls
   */
  target?: string;
  /**
   * @remarks
   * The UUID of the server to be restored.
   * 
   * This parameter is required.
   * 
   * @example
   * inet-ecs-4e876cb0-09f7-43b8-82ef-4bc7a93769b5
   */
  uuid?: string;
  /**
   * @remarks
   * The ID of the backup vault for the restoration task.
   * >You can call the [DescribeSnapshots](~~DescribeSnapshots~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * v-0002n12wokck2q0x****
   */
  vaultId?: string;
  static names(): { [key: string]: string } {
    return {
      includes: 'Includes',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      snapshotHash: 'SnapshotHash',
      snapshotId: 'SnapshotId',
      snapshotVersion: 'SnapshotVersion',
      sourceType: 'SourceType',
      target: 'Target',
      uuid: 'Uuid',
      vaultId: 'VaultId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      includes: 'string',
      resourceDirectoryAccountId: 'number',
      snapshotHash: 'string',
      snapshotId: 'string',
      snapshotVersion: 'string',
      sourceType: 'string',
      target: 'string',
      uuid: 'string',
      vaultId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

