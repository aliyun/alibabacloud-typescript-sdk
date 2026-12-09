// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MigrateDBClusterRequest extends $dara.Model {
  /**
   * @remarks
   * The reserved compute resources. Valid values: 0 ACU to 4096 ACU. Step size: 16. 1 ACU is approximately equal to 1 core and 4 GB of memory.
   * > You must include the unit when you specify this parameter. Specify this parameter only when ProductForm is set to LegacyForm.
   * 
   * @example
   * 32ACU
   */
  computeResource?: string;
  /**
   * @remarks
   * The ID of the Data Warehouse Edition cluster.
   * 
   * This parameter is required.
   * 
   * @example
   * am-bp1xxxxxxxx47
   */
  DBClusterId?: string;
  /**
   * @remarks
   * Specifies whether to only precheck the request. Default value: false. Valid values:
   * - **true**: Sends a check request to verify whether the migration requirements are met, and does **not** perform the actual migration.
   * - **false** (default): Sends a normal request.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The product form. Valid values:
   * - **IntegrationForm**: Integration form
   * - **LegacyForm**: Data Lakehouse Edition
   * 
   * @example
   * LegacyForm
   */
  productForm?: string;
  /**
   * @remarks
   * The product edition. Valid values:
   * - **BasicVersion**: Basic Edition
   * - **EnterpriseVersion**: Enterprise Edition
   * > Specify this parameter only when ProductForm is set to IntegrationForm.
   * 
   * @example
   * EnterpriseVersion
   */
  productVersion?: string;
  /**
   * @remarks
   * The number of reserved nodes. 
   * - For Enterprise Edition, the default value is 3 and the step size is 3.
   * - For Basic Edition, the default value is 1.
   * > Specify this parameter only when ProductForm is set to IntegrationForm.
   * 
   * @example
   * 3
   */
  reservedNodeCount?: number;
  /**
   * @remarks
   * The node specifications for reserved storage resources. Valid values: 8 ACU, 12 ACU, and 16 ACU.
   * > You must include the unit when you specify this parameter. Specify this parameter only when ProductForm is set to IntegrationForm.
   * 
   * @example
   * 8ACU
   */
  reservedNodeSize?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The ID of the secondary vSwitch.
   * > This parameter cannot be the same as the VSwitchId parameter.
   * 
   * @example
   * vsw-bp1aadw9k19x451gx****
   */
  secondaryVSwitchId?: string;
  /**
   * @remarks
   * The ID of the secondary zone.
   * > This parameter cannot be the same as the ZoneId parameter.
   * 
   * @example
   * cn-beijing-h
   */
  secondaryZoneId?: string;
  /**
   * @remarks
   * The number of shards. Specifies the number of shards for the instance after the migration.
   * > Specify this parameter only when ProductForm is set to LegacyForm.
   * 
   * @example
   * 128
   */
  shardNumber?: string;
  /**
   * @remarks
   * The reserved storage resources. Valid values: 0 ACU to 2064 ACU. The step size is equal to the number of ACUs specified by the StorageResourceSize parameter multiplied by 3 (default: 24 ACUs). 1 ACU is approximately equal to 1 core and 4 GB of memory.
   * > You must include the unit when you specify this parameter. Specify this parameter only when ProductForm is set to LegacyForm.
   * 
   * @example
   * 24ACU
   */
  storageResource?: string;
  /**
   * @remarks
   * The node specifications for reserved storage resources. Valid values: 8 ACU, 12 ACU, and 16 ACU.
   * > You must include the unit when you specify this parameter. Specify this parameter only when ProductForm is set to LegacyForm.
   * 
   * @example
   * 8ACU
   */
  storageResourceSize?: string;
  static names(): { [key: string]: string } {
    return {
      computeResource: 'ComputeResource',
      DBClusterId: 'DBClusterId',
      dryRun: 'DryRun',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      productForm: 'ProductForm',
      productVersion: 'ProductVersion',
      reservedNodeCount: 'ReservedNodeCount',
      reservedNodeSize: 'ReservedNodeSize',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      secondaryVSwitchId: 'SecondaryVSwitchId',
      secondaryZoneId: 'SecondaryZoneId',
      shardNumber: 'ShardNumber',
      storageResource: 'StorageResource',
      storageResourceSize: 'StorageResourceSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      computeResource: 'string',
      DBClusterId: 'string',
      dryRun: 'boolean',
      ownerAccount: 'string',
      ownerId: 'number',
      productForm: 'string',
      productVersion: 'string',
      reservedNodeCount: 'number',
      reservedNodeSize: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      secondaryVSwitchId: 'string',
      secondaryZoneId: 'string',
      shardNumber: 'string',
      storageResource: 'string',
      storageResourceSize: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

