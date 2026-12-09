// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UninstallBackupClientsRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the backup clients. The total number of client IDs and ECS instance IDs cannot exceed 20. Otherwise, an error is reported.
   * 
   * @example
   * ["c-*********************"]
   */
  clientIds?: { [key: string]: any };
  /**
   * @remarks
   * The name of the role created in Resource Access Management (RAM) of the source account for cross-account backup.
   * 
   * @example
   * BackupRole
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
   * 129349237xxxxx
   */
  crossAccountUserId?: number;
  /**
   * @remarks
   * The ECS instance IDs. You can specify up to 20 instance IDs.
   * 
   * @example
   * ["i-0xi5wj5*****v3j3bh2gj5"]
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

