// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDBClusterRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key. You can filter the cluster list by tag. You can specify up to 20 tag key-value pairs. The number n in each tag key-value pair must be different and must be a consecutive integer starting from 1. The value of `Tag.N.Key` corresponds to `Tag.N.Value`.
   * 
   * > The tag key can be up to 64 characters in length and cannot start with `aliyun`, `acs:`, `http://`, or `https://`.
   * 
   * @example
   * tag1
   */
  key?: string;
  /**
   * @remarks
   * The tag value. You can filter the cluster list by tag. You can specify up to 20 tag key-value pairs. The number n in each tag key-value pair must be different and must be a consecutive integer starting from 1. The value of `Tag.N.Key` corresponds to `Tag.N.Value`.
   * 
   * > The tag value can be up to 64 characters in length and cannot start with `aliyun`, `acs:`, `http://`, or `https://`.
   * 
   * @example
   * test1
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateDBClusterRequest extends $dara.Model {
  /**
   * @remarks
   * The reserved parameter. This parameter is not applicable.
   * 
   * @example
   * None
   */
  backupSetID?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, but you must ensure that it is unique among different requests. The token is case-sensitive and can be up to 64 ASCII characters in length.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-t7241****
   */
  clientToken?: string;
  /**
   * @remarks
   * The compute resources that are used for data computing. Increasing compute resources can accelerate data queries. Compute resources are divided into Cluster Edition and Single-node Edition.
   * - Cluster Edition provides specifications such as 16 cores and 64 GB memory (Cluster Edition), 24 cores and 96 GB memory (Cluster Edition), and 32 cores or more. Cluster Edition supports resource pool isolation, time-based elastic scaling, and tiered storage for hot and cold data.
   * - Single-node Edition provides specifications such as 8 cores and 32 GB memory, and 16 cores and 64 GB memory (Single-node Edition). Single-node Edition does not provide SLA commitments and requires a long time for fault recovery (approximately 4 to 8 hours). Single-node Edition is not recommended for production environments.
   * 
   * > - You can call the [DescribeAvailableResource](https://help.aliyun.com/document_detail/190632.html) operation to query the available compute resources in a specified region.
   * > - This parameter is required when Mode is set to **Flexible** (elastic mode).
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
   * > Cluster Edition in reserved mode is available only in regions in the Chinese mainland and the Singapore region. In the Singapore region, Cluster Edition in reserved mode can be purchased only on a pay-as-you-go basis.
   * 
   * - **MixedStorage**: Cluster Edition in elastic mode (new version).
   * 
   * > If DBClusterCategory is set to Cluster, the Mode parameter must be set to Reserver. If DBClusterCategory is set to MixedStorage, the Mode parameter must be set to Flexible. Otherwise, the cluster fails to be created.
   * 
   * This parameter is required.
   * 
   * @example
   * Cluster
   */
  DBClusterCategory?: string;
  /**
   * @remarks
   * The cluster specifications. Valid values:
   * 
   * - **C8**
   * - **C32**
   * 
   * > This parameter is required when Mode is set to Reserver (reserved mode).
   * 
   * @example
   * C8
   */
  DBClusterClass?: string;
  /**
   * @remarks
   * The description of the cluster.
   * - It cannot start with `http://` or `https://`.
   * - It must be 2 to 256 characters in length.
   * 
   * @example
   * test
   */
  DBClusterDescription?: string;
  /**
   * @remarks
   * The network type. Valid value: **VPC**.
   * 
   * This parameter is required.
   * 
   * @example
   * VPC
   */
  DBClusterNetworkType?: string;
  /**
   * @remarks
   * The version of the AnalyticDB for MySQL Data Warehouse Edition cluster. Valid value: **3.0**.
   * 
   * This parameter is required.
   * 
   * @example
   * 3.0
   */
  DBClusterVersion?: string;
  /**
   * @remarks
   * The number of node groups. Valid values: 1 to 200. The value must be an integer.
   * > This parameter is required when Mode is set to Reserver (reserved mode).
   * 
   * @example
   * 2
   */
  DBNodeGroupCount?: string;
  /**
   * @remarks
   * The storage space of a node. Unit: GB. Valid values:
   * 
   * - If the cluster specifications are C8, valid values are 100 to 1000.
   * - If the cluster specifications are C32, valid values are 100 to 8000.
   * 
   * > - This parameter is required when Mode is set to Reserver (reserved mode).
   * > - The step size is 100 GB for values less than or equal to 1000 GB, and 1000 GB for values greater than 1000 GB.
   * 
   * @example
   * 200
   */
  DBNodeStorage?: string;
  /**
   * @remarks
   * Specifies whether to enable cloud disk encryption. Valid values:
   * 
   * - true: yes.
   * - false: no.
   * 
   * @example
   * true
   */
  diskEncryption?: boolean;
  /**
   * @remarks
   * The elastic I/O resource (EIU). For more information, see [EIU overview](https://help.aliyun.com/document_detail/189505.html).
   * 
   * @example
   * 0
   */
  elasticIOResource?: string;
  /**
   * @remarks
   * Specifies whether to enable SSL encryption. Valid values:
   * 
   * - **true**: enables SSL encryption.
   * - **false**: disables SSL encryption.
   * 
   * @example
   * true
   */
  enableSSL?: boolean;
  /**
   * @remarks
   * The reserved parameter. This parameter is not applicable.
   * 
   * @example
   * None
   */
  executorCount?: string;
  /**
   * @remarks
   * The KMS ID that is used for cloud disk encryption. This parameter takes effect only when DiskEncryption is set to true.
   * 
   * @example
   * xxxxxxxx-xxxx-xxxx-xxxx-xxxx
   */
  kmsId?: string;
  /**
   * @remarks
   * The mode. Valid values:
   * - **Reserver**: reserved mode.
   * - **Flexible**: elastic mode.
   * 
   * @example
   * Reserver
   */
  mode?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The billing method. Valid values:
   * 
   * - **Postpaid**: pay-as-you-go.
   * - **Prepaid**: subscription.
   * 
   * This parameter is required.
   * 
   * @example
   * Postpaid
   */
  payType?: string;
  /**
   * @remarks
   * The subscription period of the subscription cluster. Valid values:
   * - **Year**: yearly subscription.
   * - **Month**: monthly subscription.
   * 
   * > This parameter is required when PayType is set to Prepaid (subscription).
   * 
   * @example
   * Year
   */
  period?: string;
  /**
   * @remarks
   * The region ID.
   * > You can call the [DescribeRegions](https://help.aliyun.com/document_detail/143074.html) operation to query the region ID.
   * 
   * This parameter is required.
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
   * rg-4690g37929****
   */
  resourceGroupId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The reserved parameter. This parameter is not applicable.
   * 
   * @example
   * None
   */
  restoreTime?: string;
  /**
   * @remarks
   * The reserved parameter. This parameter is not applicable.
   * 
   * @example
   * None
   */
  restoreType?: string;
  /**
   * @remarks
   * The reserved parameter. This parameter is not applicable.
   * 
   * @example
   * None
   */
  sourceDBInstanceName?: string;
  /**
   * @remarks
   * The reserved parameter. This parameter is not applicable.
   * 
   * @example
   * None
   */
  storageResource?: string;
  /**
   * @remarks
   * The reserved parameter. This parameter is not applicable.
   * 
   * @example
   * None
   */
  storageType?: string;
  /**
   * @remarks
   * The list of tags.
   */
  tag?: CreateDBClusterRequestTag[];
  /**
   * @remarks
   * The subscription duration of the subscription cluster. Valid values:
   * 
   * - If Period is set to Year, valid values are 1, 2, 3, and 5. The value must be an integer.
   * - If Period is set to Month, valid values are 1 to 11. The value must be an integer.
   * 
   * > - This parameter is required when PayType is set to Prepaid (subscription).
   * > - A longer subscription duration provides a larger discount. The actual price of a one-year subscription is more cost-effective than that of a 10-month or 11-month subscription.
   * 
   * @example
   * 1
   */
  usedTime?: string;
  /**
   * @remarks
   * The VPC ID.
   * 
   * @example
   * vpc-bp1at5ze0t5u3xtqn****
   */
  VPCId?: string;
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * @example
   * vsw-bp1aadw9k19x6cis9****
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The zone ID.
   * > You can call the [DescribeRegions](https://help.aliyun.com/document_detail/143074.html) operation to query the zone ID.
   * 
   * @example
   * cn-hangzhou-h
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      backupSetID: 'BackupSetID',
      clientToken: 'ClientToken',
      computeResource: 'ComputeResource',
      DBClusterCategory: 'DBClusterCategory',
      DBClusterClass: 'DBClusterClass',
      DBClusterDescription: 'DBClusterDescription',
      DBClusterNetworkType: 'DBClusterNetworkType',
      DBClusterVersion: 'DBClusterVersion',
      DBNodeGroupCount: 'DBNodeGroupCount',
      DBNodeStorage: 'DBNodeStorage',
      diskEncryption: 'DiskEncryption',
      elasticIOResource: 'ElasticIOResource',
      enableSSL: 'EnableSSL',
      executorCount: 'ExecutorCount',
      kmsId: 'KmsId',
      mode: 'Mode',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      payType: 'PayType',
      period: 'Period',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      restoreTime: 'RestoreTime',
      restoreType: 'RestoreType',
      sourceDBInstanceName: 'SourceDBInstanceName',
      storageResource: 'StorageResource',
      storageType: 'StorageType',
      tag: 'Tag',
      usedTime: 'UsedTime',
      VPCId: 'VPCId',
      vSwitchId: 'VSwitchId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupSetID: 'string',
      clientToken: 'string',
      computeResource: 'string',
      DBClusterCategory: 'string',
      DBClusterClass: 'string',
      DBClusterDescription: 'string',
      DBClusterNetworkType: 'string',
      DBClusterVersion: 'string',
      DBNodeGroupCount: 'string',
      DBNodeStorage: 'string',
      diskEncryption: 'boolean',
      elasticIOResource: 'string',
      enableSSL: 'boolean',
      executorCount: 'string',
      kmsId: 'string',
      mode: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      payType: 'string',
      period: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      restoreTime: 'string',
      restoreType: 'string',
      sourceDBInstanceName: 'string',
      storageResource: 'string',
      storageType: 'string',
      tag: { 'type': 'array', 'itemType': CreateDBClusterRequestTag },
      usedTime: 'string',
      VPCId: 'string',
      vSwitchId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

