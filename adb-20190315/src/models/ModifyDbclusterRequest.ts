// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDBClusterRequest extends $dara.Model {
  /**
   * @remarks
   * The compute resource. You can call the [DescribeAvailableResource](https://help.aliyun.com/document_detail/190632.html) operation to query available compute resources in a specified region.
   * > This parameter is required when Mode is set to Flexible (elastic mode).
   * 
   * @example
   * 32Core128GBNEW
   */
  computeResource?: string;
  /**
   * @remarks
   * The edition. Valid values:
   * - **Cluster**: Cluster Edition in reserved mode.
   * 
   * <props="china">
   * > You can purchase Cluster Edition in reserved mode only in regions in the Chinese mainland and the Singapore region. In the Singapore region, you can purchase Cluster Edition in reserved mode only in pay-as-you-go mode.
   * 
   * - **MixedStorage**: Cluster Edition in elastic mode (new version).
   * > If DBClusterCategory is set to Cluster, Mode must be set to Reserver. If DBClusterCategory is set to MixedStorage, Mode must be set to Flexible. Otherwise, the cluster fails to be created.
   * 
   * @example
   * MixedStorage
   */
  DBClusterCategory?: string;
  /**
   * @remarks
   * The ID of the Data Warehouse Edition cluster.
   * 
   * This parameter is required.
   * 
   * @example
   * am-bp1u8c0mgfg58****
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The node specifications. Valid values:
   * - **C8**
   * - **C32**
   * > This parameter is required when Mode is set to Reserver (reserved mode).
   * 
   * @example
   * C32
   */
  DBNodeClass?: string;
  /**
   * @remarks
   * The number of node groups. Valid values: 1 to 200.
   * > This parameter is required when Mode is set to Reserver (reserved mode).
   * 
   * @example
   * 2
   */
  DBNodeGroupCount?: string;
  /**
   * @remarks
   * The storage space of a node. Valid values:
   * <props="china">
   * - If the node class is C8, valid values are 100 to 1000 GB.
   * <props="intl">
   * - If the node class is C8, valid values are 100 to 2000 GB.
   * - If the node class is C32, valid values are 100 to 8000 GB.
   * 
   * > - This parameter is required when Mode is set to Reserver (reserved mode).
   * > - The step size is 100 GB for values less than 1000 GB, and 1000 GB for values of 1000 GB or greater.
   * 
   * @example
   * 200
   */
  DBNodeStorage?: string;
  /**
   * @remarks
   * The performance level (PL) of the cloud disk. Valid values:
   * - PL0
   * - PL1
   * - PL2
   * - PL3
   * 
   * @example
   * PL1
   */
  diskPerformanceLevel?: string;
  /**
   * @remarks
   * The number of elastic I/O resources. The maximum number of elastic I/O resources that you can purchase varies based on the specification.
   * - If the elastic I/O resource specification is 8 cores and 64 GB, you can purchase up to 32 groups.
   * - If the elastic I/O resource specification is 12 cores and 96 GB, you can purchase up to 16 groups.
   * 
   * @example
   * 2
   */
  elasticIOResource?: number;
  /**
   * @remarks
   * The node specifications for a single node of elastic I/O resources. Valid values:
   * - **8Core64GB**: If the node specifications for a single node are set to **8Core64GB**, the specifications of a group of elastic I/O resources are 24 cores and 192 GB.
   * - **12Core96GB**: If the node specifications for a single node are set to **12Core96GB**, the specifications of a group of elastic I/O resources are 36 cores and 288 GB.
   * 
   * > This configuration is supported only when the cluster meets the following conditions:
   * > - The cluster must be in elastic mode.
   * > - The cluster is in the China (Guangzhou), China (Shenzhen), China (Hangzhou), China (Shanghai), China (Qingdao), China (Beijing), or China (Zhangjiakou) region, and has a compute resource of 16 cores and 64 GB (Cluster Edition) or higher specifications.
   * > - The cluster is in other regions and has a compute resource of 32 cores and 128 GB or higher specifications.
   * 
   * @example
   * 8Core64GB
   */
  elasticIOResourceSize?: string;
  /**
   * @remarks
   * Not applicable.
   * 
   * @example
   * None
   */
  executorCount?: string;
  /**
   * @remarks
   * The mode. Valid values:
   * 
   * - **Reserver**: reserved mode.
   * - **Flexible**: elastic mode.
   * 
   * @example
   * Flexible
   */
  mode?: string;
  /**
   * @remarks
   * The modification type. Valid values:
   * 
   * - **Upgrade**: Upgrades the cluster.
   * - **Downgrade**: Downgrades the cluster.
   * 
   * @example
   * Upgrade
   */
  modifyType?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The region ID. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/143074.html) operation to query available regions.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * Not applicable.
   * 
   * @example
   * None
   */
  storageResource?: string;
  static names(): { [key: string]: string } {
    return {
      computeResource: 'ComputeResource',
      DBClusterCategory: 'DBClusterCategory',
      DBClusterId: 'DBClusterId',
      DBNodeClass: 'DBNodeClass',
      DBNodeGroupCount: 'DBNodeGroupCount',
      DBNodeStorage: 'DBNodeStorage',
      diskPerformanceLevel: 'DiskPerformanceLevel',
      elasticIOResource: 'ElasticIOResource',
      elasticIOResourceSize: 'ElasticIOResourceSize',
      executorCount: 'ExecutorCount',
      mode: 'Mode',
      modifyType: 'ModifyType',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      storageResource: 'StorageResource',
    };
  }

  static types(): { [key: string]: any } {
    return {
      computeResource: 'string',
      DBClusterCategory: 'string',
      DBClusterId: 'string',
      DBNodeClass: 'string',
      DBNodeGroupCount: 'string',
      DBNodeStorage: 'string',
      diskPerformanceLevel: 'string',
      elasticIOResource: 'number',
      elasticIOResourceSize: 'string',
      executorCount: 'string',
      mode: 'string',
      modifyType: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      regionId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      storageResource: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

