// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpgradeBackupClientsRequest extends $dara.Model {
  /**
   * @remarks
   * The list of backup client IDs. The total number of backup client IDs and ECS instance IDs cannot exceed 100. The actual data type of this parameter is a list of strings. Pass the value as a JSON array, such as ["c-xxx1","c-xxx2"]. If you pass the value as an object, a BadRequest error is returned.
   * 
   * @example
   * ["c-*********************"]
   * 
   * @deprecated
   */
  clientIds?: { [key: string]: any };
  /**
   * @remarks
   * The name of the RAM role created in the source account for cross-account backup.
   * 
   * @example
   * hbrcrossrole
   */
  crossAccountRoleName?: string;
  /**
   * @remarks
   * The cross-account backup type. Valid values: 
   * - SELF_ACCOUNT: Backs up data within the current account.
   * - CROSS_ACCOUNT: Backs up data across accounts.
   * 
   * @example
   * CROSS_ACCOUNT
   */
  crossAccountType?: string;
  /**
   * @remarks
   * The ID of the source account used for cross-account backup.
   * 
   * @example
   * 1283948272xxxxx
   */
  crossAccountUserId?: number;
  /**
   * @remarks
   * The list of ECS instance IDs. The total number of ECS instance IDs and backup client IDs cannot exceed 100. The actual data type of this parameter is a list of strings. Pass the value as a JSON array, such as ["i-xxx1","i-xxx2"]. If you pass the value as an object, a BadRequest error is returned.
   * 
   * @example
   * ["i-0xi5wj******3j3bh2gj5"]
   * 
   * @deprecated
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

