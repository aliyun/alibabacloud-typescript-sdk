// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateReplicationVaultRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the backup vault. The description can be 0 to 255 characters in length.
   * 
   * @example
   * description
   */
  description?: string;
  /**
   * @remarks
   * The encryption type of the replication target backup vault. This parameter is valid only when VaultType is set to STANDARD. The encryption type must be the same as that of the source backup vault. Valid values:
   * 
   * - **HBR_PRIVATE**: fully managed by Cloud Backup. The built-in encryption method of Cloud Backup is used.
   * - **KMS**: uses a custom key from Alibaba Cloud KMS for encryption.
   * 
   * @example
   * HBR_PRIVATE
   */
  encryptType?: string;
  /**
   * @remarks
   * The ID or alias of the custom key in Alibaba Cloud KMS. This parameter is required only when EncryptType is set to KMS.
   * 
   * @example
   * alias/test
   */
  kmsKeyId?: string;
  /**
   * @remarks
   * The data redundancy type of the backup vault. Valid values:
   * 
   * - LRS: locally redundant storage. This mechanism stores multiple replicas of each object across multiple devices in multiple facilities within the same zone to ensure data durability and availability in case of hardware failures.
   * - ZRS: zone-redundant storage. This mechanism distributes your data across three zones in the same region. If one zone becomes unavailable, your data remains accessible.
   * 
   * @example
   * LRS
   */
  redundancyType?: string;
  /**
   * @remarks
   * The ID of the region where the source vault resides.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  replicationSourceRegionId?: string;
  /**
   * @remarks
   * The ID of the source vault.
   * 
   * This parameter is required.
   * 
   * @example
   * v-*********************
   */
  replicationSourceVaultId?: string;
  /**
   * @remarks
   * The name of the backup vault. The name must be 1 to 64 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * mirrorvaultname
   */
  vaultName?: string;
  /**
   * @remarks
   * The ID of the region where the backup vault resides.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-shanghai
   */
  vaultRegionId?: string;
  /**
   * @remarks
   * The storage class of the backup vault. Valid value: **STANDARD**, which indicates standard storage.
   * 
   * @example
   * STANDARD
   */
  vaultStorageClass?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      encryptType: 'EncryptType',
      kmsKeyId: 'KmsKeyId',
      redundancyType: 'RedundancyType',
      replicationSourceRegionId: 'ReplicationSourceRegionId',
      replicationSourceVaultId: 'ReplicationSourceVaultId',
      vaultName: 'VaultName',
      vaultRegionId: 'VaultRegionId',
      vaultStorageClass: 'VaultStorageClass',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      encryptType: 'string',
      kmsKeyId: 'string',
      redundancyType: 'string',
      replicationSourceRegionId: 'string',
      replicationSourceVaultId: 'string',
      vaultName: 'string',
      vaultRegionId: 'string',
      vaultStorageClass: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

