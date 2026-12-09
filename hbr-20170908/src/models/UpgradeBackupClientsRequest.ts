// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpgradeBackupClientsRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the backup clients. The sum of the number of backup client IDs and ECS instance IDs cannot exceed 100.
   * 
   * @example
   * ["i-0xi5wj******3j3bh2gj5"]
   */
  clientIds?: { [key: string]: any };
  /**
   * @remarks
   * The name of the role created in the RAM of the source account for cross-account backup.
   * 
   * @example
   * hbrcrossrole
   */
  crossAccountRoleName?: string;
  /**
   * @remarks
   * The cross-account backup type. Valid values: 
   * - SELF_ACCOUNT: backup within the current account
   * - CROSS_ACCOUNT: cross-account backup
   * 
   * @example
   * CROSS_ACCOUNT
   */
  crossAccountType?: string;
  /**
   * @remarks
   * The ID of the source account used for the cross-account backup feature.
   * 
   * @example
   * 1283948272xxxxx
   */
  crossAccountUserId?: number;
  /**
   * @remarks
   * The IDs of the ECS instances. The sum of the number of ECS instance IDs and backup client IDs cannot exceed 100.
   * 
   * @example
   * ["c-*********************"]
   */
  instanceIds?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      clientIds: 'ClientIds',
      crossAccountRoleName: 'CrossAccountRoleName',
      crossAccountType: 'CrossAccountType',
      crossAccountUserId: 'CrossAccountUserId',
      instanceIds: 'InstanceIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientIds: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      crossAccountRoleName: 'string',
      crossAccountType: 'string',
      crossAccountUserId: 'number',
      instanceIds: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(this.clientIds) {
      $dara.Model.validateMap(this.clientIds);
    }
    if(this.instanceIds) {
      $dara.Model.validateMap(this.instanceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

