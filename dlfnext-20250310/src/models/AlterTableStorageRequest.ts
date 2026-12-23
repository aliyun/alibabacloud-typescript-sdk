// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlterTableStorageRequest extends $dara.Model {
  /**
   * @remarks
   * The storage action to be performed. This parameter is required. Valid values: TO_RESTORE (restores an Archive or Cold Archive table), TO_STANDARD (converts the storage class to Standard), TO_IA (converts the storage class to Infrequent Access), TO_ARCHIVE (converts the storage class to Archive), and TO_COLD_ARCHIVE (converts the storage class to Cold Archive).
   * 
   * @example
   * TO_RESTORE
   */
  storageAction?: string;
  /**
   * @remarks
   * The extended parameters for the storage action, specified as key-value pairs. This parameter is optional and applies only when storageAction is set to TO_RESTORE. You can specify the key storage-lifecycle.restore-state.duration-day to set the number of days for which the restored state is retained. Valid values: 1 to 7 for Archive storage and 1 to 365 for Cold Archive storage. Default value: 1. Do not specify this parameter when you perform other storage class conversion actions.
   */
  storageActionParams?: { [key: string]: string };
  /**
   * @remarks
   * A reserved field. Do not specify an actual storage class enum value when you call this operation. Leave this parameter empty or set it to NONE. Specify the target operation by using storageAction.
   * 
   * @example
   * NONE
   */
  storageClass?: string;
  static names(): { [key: string]: string } {
    return {
      storageAction: 'storageAction',
      storageActionParams: 'storageActionParams',
      storageClass: 'storageClass',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

