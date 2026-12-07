// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateFileSystemRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * Limits:
   * - The tag key cannot be empty or an empty string.
   * - The tag key can be up to 128 characters in length.
   * - The tag key cannot start with `aliyun` or `acs:`.
   * - The tag key cannot contain `http://` or `https://`.
   * 
   * @example
   * nastest
   * 
   * **if can be null:**
   * false
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * Limits:
   * - The tag value cannot be empty or an empty string.
   * - The tag value can be up to 128 characters in length.
   * - The tag value cannot contain `http://` or `https://`.
   * 
   * @example
   * testValue
   * 
   * **if can be null:**
   * false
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

export class CreateFileSystemRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum throughput of the file system. Unit: MB/s.
   * For available values, refer to the specifications on the buy page.
   * <props="china">
   * [parallel file system CPFS pay-as-you-go buy page](https://common-buy.aliyun.com/?commodityCode=nas_cpfs_post#/buy)
   * 
   * <props="intl">
   * [parallel file system CPFS pay-as-you-go buy page](https://common-buy-intl.alibabacloud.com/?spm=5176.nas_overview.0.0.7ea01dbft0dTui&commodityCode=nas_cpfspost_public_intl#/buy)
   * 
   * @example
   * 150
   */
  bandwidth?: number;
  /**
   * @remarks
   * The capacity of the file system. Unit: GiB.
   * This parameter is required and valid only when FileSystemType is set to extreme, cpfs, or cpfsse.
   * For available values, refer to the specifications on the buy page:
   * <props="china">
   * - [Extreme NAS pay-as-you-go buy page](https://common-buy.aliyun.com/?commodityCode=nas_extreme_post#/buy)
   * - [parallel file system CPFS pay-as-you-go buy page](https://common-buy.aliyun.com/?commodityCode=nas_cpfs_post#/buy)
   * 
   * <props="intl">
   * - [Extreme NAS pay-as-you-go buy page](https://common-buy-intl.alibabacloud.com/?commodityCode=nas_extpost_public_intl#/buy)
   * - [parallel file system CPFS pay-as-you-go buy page](https://common-buy-intl.alibabacloud.com/?spm=5176.nas_overview.0.0.7ea01dbft0dTui&commodityCode=nas_cpfspost_public_intl#/buy)
   * 
   * @example
   * 100
   */
  capacity?: number;
  /**
   * @remarks
   * The billing method. Valid values:
   * - PayAsYouGo: pay-as-you-go. This is the default value.
   * - Subscription: subscription.
   * 
   * @example
   * PayAsYouGo
   */
  chargeType?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, but you must make sure that the value is unique among different requests. The client token can contain only ASCII characters and cannot exceed 64 characters in length. For more information, see [Ensure idempotence](https://help.aliyun.com/document_detail/25693.html).
   * > If you do not specify this parameter, the system automatically uses the RequestId of the API request as the ClientToken. The RequestId of each API request may be different.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-42665544****
   */
  clientToken?: string;
  /**
   * @remarks
   * The description of the file system.
   * Limits:
   * - The description must be 2 to 128 characters in length.
   * - The description must start with a letter and cannot start with `http://` or `https://`.
   * - The description can contain digits, colons (:), underscores (_), and hyphens (-).
   * 
   * @example
   * The description of this file system
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run on the creation request.
   * A dry run helps you check parameter validity and inventory without actually creating the instance or incurring fees.
   * Valid values:
   * - true: performs a dry run without creating the instance. The system checks whether required parameters are specified, the request format, service limits, and File Storage NAS inventory. If the request fails the dry run, the corresponding error is returned. If the request passes the dry run, the 200 HTTP status code is returned, but FileSystemId is empty.
   * - false: performs a normal request and creates the instance directly after the request passes the check. This is the default value.
   * 
   * @example
   * true
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The subscription duration. Unit: months. This parameter is required and valid only when ChargeType is set to Subscription.
   * If no renewal is performed when the subscription instance expires, the instance is automatically released.
   * 
   * @example
   * 1
   */
  duration?: number;
  /**
   * @remarks
   * Specifies whether to encrypt the file system.
   * Uses Key Management Service (KMS) to manage keys and encrypts data at rest in the file system. You do not need to decrypt the data when reading or writing encrypted data.
   * Valid values:
   * - 0: Not encrypted. This is the default value.
   * - 1: NAS-managed key. Supported when FileSystemType is set to standard or extreme.
   * - 2: Custom key. Supported when FileSystemType is set to standard or extreme.
   * > - Extreme NAS: The custom key (KMS) feature is supported in all regions except China East 1 Finance.
   * > - General-purpose NAS: The custom key (KMS) feature is supported in all regions.
   * 
   * @example
   * 1
   */
  encryptType?: number;
  /**
   * @remarks
   * The file system type. Valid values:
   * - standard: General-purpose NAS. This is the default value.
   * - extreme: Extreme NAS.
   * - cpfs: Cloud Parallel File Storage (locally redundant).
   * - cpfsse: Cloud Parallel File Storage SE (zone-redundant).
   * - bmcpfs: CPFS for Lingjun.
   * 
   * @example
   * standard
   */
  fileSystemType?: string;
  /**
   * @remarks
   * The cluster ID (high-performance network zone). This parameter is required when FileSystemType is set to bmcpfs and cannot be modified after creation. You can call the DescribeSpecifications operation to query available values. Example: B1.
   * 
   * @example
   * B1
   */
  hpnZone?: string;
  /**
   * @remarks
   * The KMS key ID.
   * This parameter is required only when EncryptType is set to 2.
   * 
   * @example
   * fcbd****-62**-4a**-b605-c58cc1d5****
   */
  kmsKeyId?: string;
  /**
   * @remarks
   * The file transfer protocol type.
   * - When FileSystemType is set to standard, valid values are NFS and SMB.
   * - When FileSystemType is set to extreme, the valid value is NFS.
   * - When FileSystemType is set to cpfs, the valid value is cpfs.
   * - When FileSystemType is set to cpfsse, the valid value is cpfs.
   * 
   * This parameter is required.
   * 
   * @example
   * NFS
   */
  protocolType?: string;
  /**
   * @remarks
   * The read cache capacity.
   * 
   * @example
   * 10
   */
  readCacheCapacity?: number;
  /**
   * @remarks
   * The storage redundancy type. This parameter takes effect only for Cloud Parallel File Storage SE. Valid value: ZRS.
   * 
   * @example
   * ZRS
   * 
   * **if can be null:**
   * true
   */
  redundancyType?: string;
  /**
   * @remarks
   * The list of zone-redundant vSwitch IDs.
   * This parameter is required when RedundancyType is set to ZRS. You must specify three vSwitch IDs, and the vSwitches must reside in three different zones.
   * 
   * **if can be null:**
   * true
   */
  redundancyVSwitchIds?: string[];
  /**
   * @remarks
   * The resource group ID.
   * You can view the resource group ID in the [Resource Management console](https://resourcemanager.console.aliyun.com/resource-groups?).
   * 
   * @example
   * rg-acfmwavnfdf****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The snapshot ID.
   * This parameter is supported only for Advanced Extreme NAS.
   * > When you create a file system from a snapshot, the version of the created file system is the same as the version of the source file system of the snapshot. For example, if the source file system of the snapshot is version 1 and you want to create a version 2 file system, you can first create File System A from the snapshot, then create File System B that meets the version 2 configuration, copy the data from File System A to File System B, and migrate your business to File System B after the copy is complete.
   * 
   * @example
   * s-extreme-snapsho****
   */
  snapshotId?: string;
  /**
   * @remarks
   * The storage type.
   * - When FileSystemType is set to standard, valid values are Performance (Performance NAS), Capacity (Capacity NAS), Premium (Premium NAS), and Agentic (AgenticFS).
   * - When FileSystemType is set to extreme, valid values are standard (Standard Extreme NAS) and advance (Advanced Extreme NAS).
   * - When FileSystemType is set to cpfs, valid values are advance_100 (100 MB/s/TiB baseline), advance_200 (200 MB/s/TiB baseline), and economic (Economy).
   * - When FileSystemType is set to cpfsse, the valid value is advance_100 (100 MB/s/TiB baseline).
   * - When FileSystemType is set to bmcpfs, valid values are bm_advance_100 (100 MB/s/TiB baseline), bm_advance_400 (400 MB/s/TiB baseline), bm_advance_400_large (400 MB/s/TiB large capacity), bm_advance_new (performance small capacity), bm_advance_new_large (performance large capacity), cpfslight_100 (lite edition), bm_p100_stepsize_300 (P100 300 TiB step size), bm_p400_stepsize_1 (P400 1 TiB step size), and bm_p400_stepsize_300 (P400 300 TiB step size).
   * 
   * This parameter is required.
   * 
   * @example
   * Performance
   */
  storageType?: string;
  /**
   * @remarks
   * The tags.
   * Array length: 1 to 20. If the array contains multiple tag objects, the tag keys must be unique.
   */
  tag?: CreateFileSystemRequestTag[];
  /**
   * @remarks
   * The vSwitch ID.
   * - This parameter is required when FileSystemType is set to cpfs.
   * - This parameter is reserved for the API and does not take effect when FileSystemType is not set to cpfs. You do not need to configure it.
   * 
   * @example
   * vsw-bp131dkqilvw5pnlt****
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The virtual private cloud (VPC) ID.
   * - This parameter is required when FileSystemType is set to cpfs or cpfsse.
   * - This parameter is reserved for the API and does not take effect when FileSystemType is set to standard or extreme. You do not need to configure it.
   * 
   * @example
   * vpc-bp18cx9a7zoh0h9b4****
   */
  vpcId?: string;
  /**
   * @remarks
   * The zone ID.
   * A zone is a physical area with independent power and network resources in a region.
   * When FileSystemType is set to standard, this parameter is optional. By default, the system randomly selects an active zone that meets the conditional criteria based on the ProtocolType and StorageType settings.
   * When FileSystemType is set to extreme or cpfs, this parameter is required.
   * > - File systems and Elastic Computing Service server instances in different zones of the same region can communicate with each other.
   * > - Deploy the file system and the Elastic Computing Service server in the same zone to avoid cross-zone latency.
   * 
   * @example
   * cn-hangzhou-b
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      bandwidth: 'Bandwidth',
      capacity: 'Capacity',
      chargeType: 'ChargeType',
      clientToken: 'ClientToken',
      description: 'Description',
      dryRun: 'DryRun',
      duration: 'Duration',
      encryptType: 'EncryptType',
      fileSystemType: 'FileSystemType',
      hpnZone: 'HpnZone',
      kmsKeyId: 'KmsKeyId',
      protocolType: 'ProtocolType',
      readCacheCapacity: 'ReadCacheCapacity',
      redundancyType: 'RedundancyType',
      redundancyVSwitchIds: 'RedundancyVSwitchIds',
      resourceGroupId: 'ResourceGroupId',
      snapshotId: 'SnapshotId',
      storageType: 'StorageType',
      tag: 'Tag',
      vSwitchId: 'VSwitchId',
      vpcId: 'VpcId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bandwidth: 'number',
      capacity: 'number',
      chargeType: 'string',
      clientToken: 'string',
      description: 'string',
      dryRun: 'boolean',
      duration: 'number',
      encryptType: 'number',
      fileSystemType: 'string',
      hpnZone: 'string',
      kmsKeyId: 'string',
      protocolType: 'string',
      readCacheCapacity: 'number',
      redundancyType: 'string',
      redundancyVSwitchIds: { 'type': 'array', 'itemType': 'string' },
      resourceGroupId: 'string',
      snapshotId: 'string',
      storageType: 'string',
      tag: { 'type': 'array', 'itemType': CreateFileSystemRequestTag },
      vSwitchId: 'string',
      vpcId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.redundancyVSwitchIds)) {
      $dara.Model.validateArray(this.redundancyVSwitchIds);
    }
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

