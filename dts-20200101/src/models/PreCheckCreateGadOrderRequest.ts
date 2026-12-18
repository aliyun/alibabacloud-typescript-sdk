// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PreCheckCreateGadOrderRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the global active instance group.
   * 
   * @example
   * gad-bp1i99e8l7913****
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the primary database.
   * 
   * @example
   * demo1
   */
  masterDatabaseName?: string;
  /**
   * @remarks
   * The architecture type of the primary database. Valid values:
   * - 1: replica set
   * - 2: sharded cluster
   * 
   * @example
   * 1
   */
  masterEngineArchType?: string;
  /**
   * @remarks
   * The shard account of the primary database.
   * 
   * @example
   * dts_shard_user
   */
  masterShardAccountName?: string;
  /**
   * @remarks
   * The password of the shard account for the primary database.
   * 
   * @example
   * DtsShard****2026
   */
  masterShardAccountPassword?: string;
  ownerId?: string;
  /**
   * @remarks
   * The region where the DTS instance resides. For more information, see [Supported regions](https://help.aliyun.com/document_detail/141033.html).
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * rg-acfntftbiobqyky
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The name of the secondary database.
   * 
   * @example
   * demo1
   */
  slaveDatabaseName?: string;
  /**
   * @remarks
   * The instance ID of the secondary database.
   * 
   * @example
   * rm-bp17562h64****
   */
  slaveDbInstanceId?: string;
  /**
   * @remarks
   * The region of the secondary database instance.
   * 
   * @example
   * cn-hangzhou
   */
  slaveDbInstanceRegion?: string;
  /**
   * @remarks
   * The architecture type of the secondary database engine.
   * 
   * @example
   * 1
   */
  slaveEngineArchType?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      masterDatabaseName: 'MasterDatabaseName',
      masterEngineArchType: 'MasterEngineArchType',
      masterShardAccountName: 'MasterShardAccountName',
      masterShardAccountPassword: 'MasterShardAccountPassword',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      slaveDatabaseName: 'SlaveDatabaseName',
      slaveDbInstanceId: 'SlaveDbInstanceId',
      slaveDbInstanceRegion: 'SlaveDbInstanceRegion',
      slaveEngineArchType: 'SlaveEngineArchType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      masterDatabaseName: 'string',
      masterEngineArchType: 'string',
      masterShardAccountName: 'string',
      masterShardAccountPassword: 'string',
      ownerId: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      slaveDatabaseName: 'string',
      slaveDbInstanceId: 'string',
      slaveDbInstanceRegion: 'string',
      slaveEngineArchType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

