// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDBClusterShardNumberRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the AnalyticDB for MySQL Data Warehouse Edition cluster.
   * > You can call the [DescribeDBClusters](https://help.aliyun.com/document_detail/129857.html) operation to query the IDs of all AnalyticDB for MySQL Data Warehouse Edition clusters in the specified region.
   * 
   * This parameter is required.
   * 
   * @example
   * amv-bp1xxxxxxxx47
   */
  DBClusterId?: string;
  /**
   * @remarks
   * Specifies whether to only precheck the request. Default value: false. Valid values:
   * - true: Sends a check request to verify whether the instance meets the prerequisites for modifying the number of shards and whether the specified target number of shards is valid. The modification is **not** executed.
   * - false (default): Sends a normal request. After the request passes the check, a background task is triggered to change the number of shards for the cluster.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * Specifies whether to roll back the operation.
   */
  isRollback?: boolean;
  /**
   * @remarks
   * The target number of shards.
   * 
   * @example
   * 256
   */
  newShardNumber?: number;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The region ID.
   * > You can call the [DescribeRegions](https://help.aliyun.com/document_detail/143074.html) operation to query region IDs.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The time when the system executes the operation for the target pending O&M event. Specify the time in the `yyyy-MM-ddTHH:mm:ssZ` format. The time must be in UTC.
   * 
   * @example
   * 2021-07-09T22:00:00Z
   */
  switchTime?: string;
  /**
   * @remarks
   * The execution time of the modification. Valid values:
   * 
   * - **0**: Default value. The modification is executed immediately.
   * - **1**: The modification is executed within the O&M window of the instance.
   * - **2**: The modification is executed at a specified time. If you set this parameter to 2, you must also specify the **SwitchTime** parameter.
   * 
   * @example
   * 0
   */
  switchTimeMode?: number;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      dryRun: 'DryRun',
      isRollback: 'IsRollback',
      newShardNumber: 'NewShardNumber',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      switchTime: 'SwitchTime',
      switchTimeMode: 'SwitchTimeMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      dryRun: 'boolean',
      isRollback: 'boolean',
      newShardNumber: 'number',
      ownerAccount: 'string',
      ownerId: 'number',
      regionId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      switchTime: 'string',
      switchTimeMode: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

