// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpgradeDBInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The cache space of the Serverless instance. Unit: GB.
   * > This parameter is required only for Serverless Pro instances.
   * 
   * @example
   * 800
   */
  cacheStorageSize?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated. You do not need to specify this parameter.
   * 
   * @example
   * null
   */
  DBInstanceClass?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated. You do not need to specify this parameter.
   * 
   * @example
   * null
   */
  DBInstanceGroupCount?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * > You can call the [DescribeDBInstances](https://help.aliyun.com/document_detail/86911.html) operation to query the IDs of all AnalyticDB for PostgreSQL instances in the specified region.
   * 
   * This parameter is required.
   * 
   * @example
   * gp-rj***************
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The effective time. Valid values:
   * * **Immediate** (default): The change takes effect immediately.
   * * **MaintainTime**: The change takes effect during the specified maintenance window. For more information, see ModifyDBInstanceMaintainTime.
   * 
   * @example
   * Immediate
   */
  effectiveTime?: string;
  /**
   * @remarks
   * The specifications of segment nodes. For more information about supported node specifications, see [Specifications and selection](https://help.aliyun.com/document_detail/35406.html).
   * 
   * > This parameter is supported only for instances in elastic storage mode.
   * 
   * @example
   * 4C16G
   */
  instanceSpec?: string;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated. You do not need to specify this parameter.
   * 
   * @example
   * null
   */
  masterNodeNum?: string;
  ownerId?: number;
  /**
   * @remarks
   * **[Deprecated]** This parameter is deprecated. You do not need to specify this parameter.
   * 
   * @example
   * null
   */
  payType?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * > You can call the [DescribeRegions](https://help.aliyun.com/document_detail/86912.html) operation to query available region IDs.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the resource group to which the instance belongs. For more information about how to obtain the resource group ID, see [View the basic information of a resource group](https://help.aliyun.com/document_detail/151181.html).
   * 
   * @example
   * rg-bp67acfmxazb4p****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The performance level (PL) of the cloud disk. Valid values:
   * 
   * - **pl0**: PL0.
   * - **pl1**: PL1.
   * - **pl2**: PL2.
   * 
   * @example
   * pl1
   */
  segDiskPerformanceLevel?: string;
  /**
   * @remarks
   * The number of segment nodes. The supported number of nodes varies based on the instance resource type and edition as follows:
   * 
   * - High-availability Edition in elastic storage mode: Valid values: 4 to 512. Step: 4.
   * - <props="china">Basic Edition (formerly High-instance edition)<props="intl">High-instance edition in elastic storage mode: Valid values: 2 to 512. Step: 2.
   * - Serverless manual scheduling mode: Valid values: 2 to 512. Step: 2.
   * 
   * @example
   * 2
   */
  segNodeNum?: string;
  /**
   * @remarks
   * The new disk storage type. Currently, only ESSDs (standard SSDs) are supported. Set the value to **cloud_essd**.
   * 
   * @example
   * cloud_essd
   */
  segStorageType?: string;
  /**
   * @remarks
   * - Serverless instance:
   * The threshold of compute resources. Valid values: 8 to 32. Step: 8. Unit: ACU. Default value: 32.
   * 
   * - Serverless Pro instance:
   * The reserved compute resources. Valid values: 16 to 1024. Unit: ACU. Default value: 16. Step rules:
   *   - 16 to 32: Step is 4.
   *   - 32 to 64: Step is 8.
   *   - 64 to 128: Step is 16.
   *   - 128 to 256: Step is 32.
   *   - Greater than 256: Step is 64.
   * > This parameter is required only for instances in Serverless automatic scheduling mode and Serverless Pro instances.
   * 
   * @example
   * 16
   */
  serverlessResource?: string;
  /**
   * @remarks
   * The storage capacity of segment nodes. Unit: GB. Valid values: 50 to <props="china">8000<props="intl">6000. Step: 50.
   * 
   * > This parameter is supported only for instances in elastic storage mode.
   * 
   * @example
   * 100
   */
  storageSize?: string;
  /**
   * @remarks
   * The type of instance specification change. Valid values:
   * 
   * - **0** (default): Changes the number of segment nodes. The SegNodeNum parameter is required, and other parameters do not take effect.
   * - **1**: Changes the node specifications and storage space size of segment nodes. The InstanceSpec parameter is required. The StorageSize parameter is optional and must be greater than or equal to the current instance storage.
   * - **2**: Changes the number of master nodes. The MasterNodeNum parameter is required, and other parameters do not take effect.
   * - **3**: Changes the disk storage type and performance level (PL). The SegDiskPerformanceLevel and SegStorageType parameters are required, and other parameters do not take effect.
   * 
   * > - The support for changing the specifications of compute nodes varies based on the instance resource type. For more information, see [Precautions](https://help.aliyun.com/document_detail/50956.html).
   * - After you select a change type, only the corresponding parameters take effect. For example, if you set the **UpgradeType** parameter to 0 and specify parameters for changing both the number of segment nodes and the number of master nodes, only the parameters for changing the number of segment nodes take effect.
   * - Only the China site supports changing the number of master nodes.
   * - You can only change the disk storage type from ultra disk to ESSD (standard SSD).
   * 
   * @example
   * 0
   */
  upgradeType?: number;
  static names(): { [key: string]: string } {
    return {
      cacheStorageSize: 'CacheStorageSize',
      DBInstanceClass: 'DBInstanceClass',
      DBInstanceGroupCount: 'DBInstanceGroupCount',
      DBInstanceId: 'DBInstanceId',
      effectiveTime: 'EffectiveTime',
      instanceSpec: 'InstanceSpec',
      masterNodeNum: 'MasterNodeNum',
      ownerId: 'OwnerId',
      payType: 'PayType',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      segDiskPerformanceLevel: 'SegDiskPerformanceLevel',
      segNodeNum: 'SegNodeNum',
      segStorageType: 'SegStorageType',
      serverlessResource: 'ServerlessResource',
      storageSize: 'StorageSize',
      upgradeType: 'UpgradeType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cacheStorageSize: 'string',
      DBInstanceClass: 'string',
      DBInstanceGroupCount: 'string',
      DBInstanceId: 'string',
      effectiveTime: 'string',
      instanceSpec: 'string',
      masterNodeNum: 'string',
      ownerId: 'number',
      payType: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      segDiskPerformanceLevel: 'string',
      segNodeNum: 'string',
      segStorageType: 'string',
      serverlessResource: 'string',
      storageSize: 'string',
      upgradeType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

