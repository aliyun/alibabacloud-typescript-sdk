// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateBackupRequest extends $dara.Model {
  /**
   * @remarks
   * The backup method of the instance. Valid values:
   * - **Snapshot**: snapshot backup.
   * - **Logical**: logical backup.
   * - **Physical** (default): physical backup.
   * 
   * > - Cloud disk instances support only snapshot backups.
   * > - Only replica set and sharded cluster instances support selecting a backup method. For standalone instances, you do not need to specify this parameter, and snapshot backup is used by default.
   * 
   * @example
   * Logical
   */
  backupMethod?: string;
  /**
   * @remarks
   * The retention period of the backup. This parameter is applicable only to cloud disk replica set and cloud disk sharded cluster instances.
   * 
   * > If you do not specify this parameter, the retention period remains the same as that in the default backup policy. Valid values: 
   * > - 7 to 730: The backup is retained for 7 to 730 days.
   * > - -1: The backup is permanently retained.
   * 
   * @example
   * 30
   */
  backupRetentionPeriod?: number;
  /**
   * @remarks
   * The backup note. It cannot start with http:// or https://. It can contain uppercase and lowercase letters, Chinese characters, digits, underscores (_), and hyphens (-). The value must be 2 to 256 characters in length.
   * 
   * @example
   * Backup_Comment
   */
  comment?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * d-bp2235****
   */
  DBInstanceId?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      backupMethod: 'BackupMethod',
      backupRetentionPeriod: 'BackupRetentionPeriod',
      comment: 'Comment',
      DBInstanceId: 'DBInstanceId',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupMethod: 'string',
      backupRetentionPeriod: 'number',
      comment: 'string',
      DBInstanceId: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

