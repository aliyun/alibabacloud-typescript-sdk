// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSnapshotExpireTimeRequest extends $dara.Model {
  /**
   * @remarks
   * The updated expiration time of the backup point. The value is a UNIX timestamp in seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1640334062
   */
  expireTime?: number;
  /**
   * @remarks
   * The ID of the backup point.
   * 
   * This parameter is required.
   * 
   * @example
   * s-*********************
   */
  snapshotId?: string;
  /**
   * @remarks
   * The data source type. The supported data source types are listed in the valid values.
   * 
   * This parameter is required.
   * 
   * @example
   * NAS
   */
  sourceType?: string;
  /**
   * @remarks
   * The ID of the backup vault.
   * 
   * This parameter is required.
   * 
   * @example
   * v-000au6bq******mpu
   */
  vaultId?: string;
  static names(): { [key: string]: string } {
    return {
      expireTime: 'ExpireTime',
      snapshotId: 'SnapshotId',
      sourceType: 'SourceType',
      vaultId: 'VaultId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expireTime: 'number',
      snapshotId: 'string',
      sourceType: 'string',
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

