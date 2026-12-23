// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlterPartitionStorageRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the target partition. This parameter is required. Concatenate the partition keys in the order of the table partition keys in the key=value format, and separate multi-level partitions with a forward slash (/).
   * 
   * @example
   * dt=2026-12-01/hr=10
   */
  partitionName?: string;
  /**
   * @remarks
   * The storage action to be executed. This parameter is required. Valid values:
   * - TO_RESTORE: Restores an archive or cold archive partition.
   * - TO_STANDARD: Transitions the partition to standard storage.
   * - TO_IA: Transitions the partition to Infrequent Access storage.
   * - TO_ARCHIVE: Transitions the partition to archive storage.
   * - TO_COLD_ARCHIVE: Transitions the partition to cold archive storage.
   * 
   * @example
   * TO_RESTORE
   */
  storageAction?: string;
  /**
   * @remarks
   * The extended parameters for the storage action in key-value pairs. Only when storageAction is set to TO_RESTORE, you can optionally pass the key storage-lifecycle.restore-state.duration-day to specify the restore duration in days. Archive storage supports 1 to 7 days, and cold archive storage supports 1 to 365 days. The default value is 1 if this parameter is not specified. Do not pass this parameter when executing other storage class transition actions.
   */
  storageActionParams?: { [key: string]: string };
  /**
   * @remarks
   * A reserved field. Do not pass an actual storage class enumeration when calling this operation. Leave it empty or pass NONE. Specify the target operation uniformly through storageAction.
   * 
   * @example
   * NONE
   */
  storageClass?: string;
  static names(): { [key: string]: string } {
    return {
      partitionName: 'partitionName',
      storageAction: 'storageAction',
      storageActionParams: 'storageActionParams',
      storageClass: 'storageClass',
    };
  }

  static types(): { [key: string]: any } {
    return {
      partitionName: 'string',
      storageAction: 'string',
      storageActionParams: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      storageClass: 'string',
    };
  }

  validate() {
    if(this.storageActionParams) {
      $dara.Model.validateMap(this.storageActionParams);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

