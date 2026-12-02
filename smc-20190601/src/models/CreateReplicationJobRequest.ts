// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateReplicationJobRequestDataDiskPart extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable block replication for partition N on data cloud disk N. Valid values:
   * - true
   * - false
   * 
   * Default value: true.
   * 
   * @example
   * true
   */
  block?: boolean;
  /**
   * @remarks
   * The device identifier of partition N on destination data cloud disk N. For the actual value of N, refer to the partition device identifier of the migration source.
   * > When DataDisk.N.Part.N.SizeBytes is not empty, this parameter cannot be empty.
   * 
   * @example
   * 0_1
   */
  device?: string;
  /**
   * @remarks
   * The size of partition N on destination data cloud disk N. Unit: bytes. Default value: the size of the source data cloud disk partition.
   * > - The size of a partition cannot exceed the size of the data cloud disk, and the sum of the sizes of all partitions on the same data cloud disk cannot exceed the size of the data cloud disk.
   * - When DataDisk.N.Part.N.Device is not empty, this parameter cannot be empty.
   * 
   * @example
   * 254803968
   */
  sizeBytes?: number;
  static names(): { [key: string]: string } {
    return {
      block: 'Block',
      device: 'Device',
      sizeBytes: 'SizeBytes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      block: 'boolean',
      device: 'string',
      sizeBytes: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateReplicationJobRequestDataDisk extends $dara.Model {
  /**
   * @remarks
   * The sequence number of the data cloud disk of the target ECS server. The initial value is 1. Valid values: 1 to 16.
   * 
   * > You can only create target data cloud disks for the data cloud disks that exist on the migration source.
   * 
   * @example
   * 1
   */
  index?: number;
  /**
   * @remarks
   * The list of partitions.
   */
  part?: CreateReplicationJobRequestDataDiskPart[];
  /**
   * @remarks
   * The size of the data cloud disk of the target ECS server. Unit: GiB. Valid values: 20 to 32768.
   * > The value of this parameter must be greater than the actual used space of the data cloud disk on the migration source. For example, if the size of the source data cloud disk is 500 GiB and the actual used space is 100 GiB, the value of this parameter must be greater than 100 GiB.
   * 
   * @example
   * 100
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      index: 'Index',
      part: 'Part',
      size: 'Size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      index: 'number',
      part: { 'type': 'array', 'itemType': CreateReplicationJobRequestDataDiskPart },
      size: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.part)) {
      $dara.Model.validateArray(this.part);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateReplicationJobRequestDisksDataPart extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable block replication for the data cloud disk partition. Valid values:
   * 
   * - true: enables block replication for the data cloud disk partition.
   * - false: disables block replication for the data cloud disk partition.
   * 
   * @example
   * true
   */
  block?: boolean;
  /**
   * @remarks
   * The path of the data cloud disk partition.
   * 
   * @example
   * /home/date
   */
  path?: string;
  /**
   * @remarks
   * The size of the data cloud disk partition. Unit: bytes.
   * 
   * @example
   * 21474836480
   */
  sizeBytes?: number;
  static names(): { [key: string]: string } {
    return {
      block: 'Block',
      path: 'Path',
      sizeBytes: 'SizeBytes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      block: 'boolean',
      path: 'string',
      sizeBytes: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateReplicationJobRequestDisksData extends $dara.Model {
  /**
   * @remarks
   * The ID of the data cloud disk.
   * 
   * @example
   * d-2ze8hyowhdgd6ou2m5z6
   */
  diskId?: string;
  /**
   * @remarks
   * Specifies whether to use LVM for the data cloud disk. Valid values:
   * 
   * - true: uses LVM.
   * 
   * - false: does not use LVM.
   */
  LVM?: boolean;
  /**
   * @remarks
   * The partition information of the data cloud disk.
   */
  part?: CreateReplicationJobRequestDisksDataPart[];
  /**
   * @remarks
   * The size of the data cloud disk on the migration source. Unit: GiB.
   * 
   * @example
   * 80
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      diskId: 'DiskId',
      LVM: 'LVM',
      part: 'Part',
      size: 'Size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      diskId: 'string',
      LVM: 'boolean',
      part: { 'type': 'array', 'itemType': CreateReplicationJobRequestDisksDataPart },
      size: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.part)) {
      $dara.Model.validateArray(this.part);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateReplicationJobRequestDisksSystemPart extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable block replication for the system cloud disk partition.
   * 
   * @example
   * true
   */
  block?: boolean;
  /**
   * @remarks
   * The path of the system cloud disk partition.
   * 
   * @example
   * /boot
   */
  path?: string;
  /**
   * @remarks
   * The size of the system cloud disk partition. Unit: bytes.
   * 
   * @example
   * 254803968
   */
  sizeBytes?: number;
  static names(): { [key: string]: string } {
    return {
      block: 'Block',
      path: 'Path',
      sizeBytes: 'SizeBytes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      block: 'boolean',
      path: 'string',
      sizeBytes: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateReplicationJobRequestDisksSystem extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to use Logical Volume Manager (LVM). Valid values:
   * 
   * - true: uses LVM.
   * 
   * - false: does not use LVM.
   * 
   * LVM is not supported in the following scenarios:
   *   - The migration source runs a Windows operating system.
   *   - The system cloud disk does not have a boot partition.
   * 
   * If LVM is enabled, this feature does not take effect in the following scenarios:
   * 
   *   - The migration source does not support lvm2 or the lvm2 package is not installed.
   * 
   *   - The migration source runs a Debian operating system with a kernel version of 3.x or earlier, and a disk mounted with the XFS file system.
   * 
   * @example
   * true
   */
  LVM?: boolean;
  /**
   * @remarks
   * The partition information of the system cloud disk.
   */
  part?: CreateReplicationJobRequestDisksSystemPart[];
  /**
   * @remarks
   * The size of the system cloud disk on the migration source. Unit: GiB. Valid values: 20 to 32768.
   * 
   * > The value of this parameter must be greater than the actual used space of the system cloud disk on the source server. For example, if the size of the source system cloud disk is 500 GiB and the actual used space is 100 GiB, the value of this parameter must be greater than 100 GiB.
   * 
   * @example
   * 100
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      LVM: 'LVM',
      part: 'Part',
      size: 'Size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      LVM: 'boolean',
      part: { 'type': 'array', 'itemType': CreateReplicationJobRequestDisksSystemPart },
      size: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.part)) {
      $dara.Model.validateArray(this.part);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateReplicationJobRequestDisks extends $dara.Model {
  /**
   * @remarks
   * The partition information of the data cloud disk.
   */
  data?: CreateReplicationJobRequestDisksData[];
  /**
   * @remarks
   * The system cloud disk information.
   */
  system?: CreateReplicationJobRequestDisksSystem;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      system: 'System',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': CreateReplicationJobRequestDisksData },
      system: CreateReplicationJobRequestDisksSystem,
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    if(this.system && typeof (this.system as any).validate === 'function') {
      (this.system as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateReplicationJobRequestSystemDiskPart extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable block replication for system cloud disk partition N. Valid values:
   * - true
   * - false
   * 
   * Default value: true.
   * 
   * @example
   * true
   */
  block?: boolean;
  /**
   * @remarks
   * The device identifier of destination system cloud disk partition N. For the actual value of N, refer to the partition device identifier of the migration source.
   * > When SystemDiskPart.N.SizeBytes is not empty, this parameter cannot be empty.
   * 
   * @example
   * 0_1
   */
  device?: string;
  /**
   * @remarks
   * The size of system cloud disk partition N. Unit: bytes. Default value: the size of the source system cloud disk partition.
   * > - The size of a partition cannot exceed the size of the system cloud disk, and the sum of the sizes of all partitions on the system cloud disk cannot exceed the size of the system cloud disk.
   * - When SystemDiskPart.N.Device is not empty, this parameter cannot be empty.
   * 
   * @example
   * 254803968
   */
  sizeBytes?: number;
  static names(): { [key: string]: string } {
    return {
      block: 'Block',
      device: 'Device',
      sizeBytes: 'SizeBytes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      block: 'boolean',
      device: 'string',
      sizeBytes: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateReplicationJobRequestTag extends $dara.Model {
  /**
   * @remarks
   * The tag key of the migration task. Valid values of N: 1 to 20.
   * 
   * Once specified, this value cannot be an empty string. It can be up to 128 characters in length and cannot start with `aliyun`, `acs:`, `http://`, or `https://`.
   * 
   * @example
   * TestKey
   */
  key?: string;
  /**
   * @remarks
   * The tag value of the migration task. Valid values of N: 1 to 20.
   * 
   * Once specified, this value can be an empty string. It can be up to 128 characters in length and cannot start with `aliyun`, `acs:`, `http://`, or `https://`.
   * 
   * @example
   * TestValue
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

export class CreateReplicationJobRequest extends $dara.Model {
  /**
   * @remarks
   * Ensures the idempotence of the request. You can generate a parameter value of up to 64 ASCII characters from the client and assign the value to ClientToken to ensure the idempotence of retried requests. For more information, see [How to ensure idempotence](https://help.aliyun.com/document_detail/25693.html).
   * 
   * @example
   * 123e4567-e89b-12d3-a456-426655440000
   */
  clientToken?: string;
  /**
   * @remarks
   * The namespace of Docker. For more information about Docker container images, see [Container Registry](https://help.aliyun.com/document_detail/60744.html).
   * 
   * @example
   * testNamespace
   */
  containerNamespace?: string;
  /**
   * @remarks
   * The image repository of Docker. For more information about Docker container images, see [Container Registry](https://help.aliyun.com/document_detail/60744.html).
   * 
   * @example
   * testRepository
   */
  containerRepository?: string;
  /**
   * @remarks
   * The image tag of Docker. For more information about Docker container images, see [Container Registry](https://help.aliyun.com/document_detail/60744.html).
   * 
   * @example
   * CentOS:v1
   */
  containerTag?: string;
  /**
   * @remarks
   * The list of data cloud disk information.
   */
  dataDisk?: CreateReplicationJobRequestDataDisk[];
  /**
   * @remarks
   * The description of the migration task.
   * 
   * The description must be 2 to 128 characters in length, and must start with a letter or a Chinese character. It cannot start with `http://` or `https://`. It can contain digits, colons (:), underscores (_), and hyphens (-).
   * 
   * @example
   * This_is_a_migration_task
   */
  description?: string;
  /**
   * @remarks
   * The disk information.
   */
  disks?: CreateReplicationJobRequestDisks;
  /**
   * @remarks
   * The time interval at which the incremental migration task runs. Unit: hours. Valid values: 1 to 168.
   * 
   * This parameter is required when the RunOnce parameter is set to false.
   * 
   * Default value: none.
   * 
   * @example
   * 12
   */
  frequency?: number;
  /**
   * @remarks
   * The name of the destination Alibaba Cloud image delivered by the migration task. The name of the destination image must meet the following requirements:
   * 
   * - The image name must be unique within the same Alibaba Cloud region.
   * - The name must be 2 to 128 characters in length, and must start with a letter or a Chinese character. It cannot start with `http://` or `https://`. It can contain digits, colons (:), underscores (_), and hyphens (-).
   * 
   * > During the execution of the migration task, if an image with the same name already exists in the current region, the system automatically appends the migration task ID (JobId) to the image name as a suffix. Example: ImageName_j-2zexxxxxxxxxxxxx.
   * 
   * @example
   * testAliCloudImageName
   */
  imageName?: string;
  /**
   * @remarks
   * The ID of the target instance.
   * 
   * @example
   * i-bp1f1dvfto1sigz5****
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the instance RAM role.
   * 
   * @example
   * SMCAdmin
   */
  instanceRamRole?: string;
  /**
   * @remarks
   * The instance type of the intermediate instance.
   * 
   * You can call the [DescribeInstanceTypes](https://help.aliyun.com/document_detail/25620.html) operation to query the instance types provided by ECS servers.
   * 
   * - If you specify this parameter, the system uses this instance type to create the intermediate instance. If the inventory of this instance type is insufficient, the creation of the migration task fails.
   * - If you do not specify this parameter, the system selects an instance type in a specific order to create the intermediate instance by default. For more information, see [What are the instance types of intermediate instances?](https://help.aliyun.com/document_detail/121707.html) in the SMC FAQ.
   * 
   * @example
   * ecs.c6.large
   */
  instanceType?: string;
  /**
   * @remarks
   * The type of the migration task. Valid values:
   * 
   * - 0: server migration.
   * - 1: operating system migration.
   * - 2: cross-zone migration.
   * - 3: VMware agentless migration.
   * - 8: scale-in migration.
   * 
   * @example
   * 0
   */
  jobType?: number;
  /**
   * @remarks
   * The launch parameters. This parameter is required when TargetType is set to NewInstance.
   * 
   * @example
   * Sample parameter configuration: {     "regionId": "cn-hangzhou",     "zoneId": "cn-hangzhou-i",     "instanceType": "ecs.c5.large",     "diskCategory": "cloud_essd",     "diskPerformanceLevel": "PL0",     "diskEncrypted": true,     "vpcId": "vpc-xxx",     "vSwitchId": "vsw-xxx",     "securityGroupId": "sg-xxx",     "internetMaxBandwidthOut": 10,     "ipStrategy":"auto",     "autoStart": true }
   */
  launchParameters?: string;
  /**
   * @remarks
   * The ID of the instance launch template.
   * 
   * @example
   * lt-bp16jovvln1cgaaq****
   */
  launchTemplateId?: string;
  /**
   * @remarks
   * The version of the instance launch template.
   * 
   * @example
   * 1
   */
  launchTemplateVersion?: string;
  /**
   * @remarks
   * The license type. Valid values:
   * 
   * - Empty value: no license.
   * - BYOL: Bring Your Own License.
   * 
   * For more information, see [SMC FAQ](https://help.aliyun.com/document_detail/121707.html).
   * 
   * @example
   * BYOL
   */
  licenseType?: string;
  /**
   * @remarks
   * The maximum number of images retained by default for the incremental migration task. Valid values: 1 to 10.
   * 
   * This parameter is required when the RunOnce parameter is set to false.
   * 
   * Default value: none.
   * 
   * @example
   * 10
   */
  maxNumberOfImageToKeep?: number;
  /**
   * @remarks
   * The name of the migration task. The name must meet the following requirements:
   * 
   * - The task name must be unique.
   * - The name must be 2 to 128 characters in length, and must start with a letter or a Chinese character. It cannot start with `http://` or `https://`. It can contain digits, colons (:), underscores (_), and hyphens (-).
   * 
   * @example
   * testMigrationTaskName
   */
  name?: string;
  /**
   * @remarks
   * The network mode for data transmission. Valid values:
   * 
   * - 0: Internet transmission mode. In this mode, your source server must be able to access the Internet, and the migration data is transmitted over the Internet.
   * - 2: Internal network transmission mode. If you select this mode, you must set the VSwitchId parameter. The VpcId parameter is optional because the service can query it internally through an API operation.
   * 
   * Default value: 0.
   * 
   * @example
   * 0
   */
  netMode?: number;
  ownerId?: number;
  /**
   * @remarks
   * The ID of the destination Alibaba Cloud region to which the migration source is migrated.
   * 
   * For example, if you want to migrate the source server to Hangzhou, the corresponding Alibaba Cloud region ID is `cn-hangzhou`. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/25609.html) operation to query the latest list of Alibaba Cloud regions.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The parameter information of the replication driver. The parameter information is in the JSON format and consists of fixed key-value pairs. Maximum length: 2,048 characters.
   * 
   * A replication driver is a tool used to replicate data from the source server to the intermediate instance. Different replication drivers may support different parameters. The SMT replication driver currently supports the following parameters:
   * - bandwidth_limit: the bandwidth limit for the transmission speed.
   * - compress_level: the compression ratio for the transmission.
   * - checksum: specifies whether to enable checksum verification.
   * 
   * For the valid values of the replication driver, see the SourceServers.ReplicationDriver response parameter in [DescribeSourceServers](https://help.aliyun.com/document_detail/121818.html).
   * 
   * @example
   * {"bandwidth_limit":0,"compress_level":1,"checksum":true}
   */
  replicationParameters?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-acfmw3ty5y7****
   */
  resourceGroupId?: string;
  resourceOwnerAccount?: string;
  /**
   * @remarks
   * Specifies whether to create a one-time migration task or an incremental migration task. Valid values:
   * 
   * - true: one-time migration task. After the task is created, it is executed only once. This is the default value.
   * 
   * - false: incremental migration task. After the task is created, it is automatically executed on a periodic basis based on the value of the Frequency parameter. You can use an incremental migration task to synchronize incremental data from the source server to Alibaba Cloud without interrupting your business, and generate a full data image of the source server at the time the task runs.
   * 
   * > You can specify this parameter only when you create a migration task. After the parameter is specified, it cannot be changed.
   * 
   * @example
   * true
   */
  runOnce?: boolean;
  /**
   * @remarks
   * The execution time of the migration task. The value of this parameter must meet the following requirements:
   * 
   * - The time must follow the ISO 8601 standard and use the UTC+0 time zone. The format is YYYY-MM-DDThh:mm:ssZ. For example, 2018-01-01T12:00:00Z specifies 20:00:00 on January 1, 2018 (UTC+8).
   * - The time must be later than the current time and within 30 days.
   * 
   * > If this parameter is left empty, SMC does not start the migration task. You must call the [StartReplicationJob](https://help.aliyun.com/document_detail/121823.html) operation to start the task.
   * 
   * @example
   * 2019-06-04T13:35:00Z
   */
  scheduledStartTime?: string;
  /**
   * @remarks
   * The ID of the migration source.
   * 
   * This parameter is required.
   * 
   * @example
   * s-bp1e2fsl57knvuug****
   */
  sourceId?: string;
  /**
   * @remarks
   * The partition information of the system cloud disk.
   */
  systemDiskPart?: CreateReplicationJobRequestSystemDiskPart[];
  /**
   * @remarks
   * The size of the system cloud disk of the target ECS server. Unit: GiB. Valid values: 20 to 2048.
   * 
   * > The value of this parameter must be greater than the actual used space of the system cloud disk on the migration source. For example, if the size of the source system cloud disk is 500 GiB and the actual used space is 100 GiB, the value of this parameter must be greater than 100 GiB.
   * 
   * @example
   * 80
   */
  systemDiskSize?: number;
  /**
   * @remarks
   * The list of tags.
   */
  tag?: CreateReplicationJobRequestTag[];
  /**
   * @remarks
   * The type of the migration target delivered by the migration task. Valid values:
   * - Image: After the migration succeeds, Server Migration Center (SMC) generates an Alibaba Cloud image for your migration source.
   * - ContainerImage: After the migration succeeds, SMC generates a Docker container image for your migration source.
   * - TargetInstance: After the migration succeeds, SMC migrates your migration source directly to the target instance. When you specify the value for this parameter, you must also specify the InstanceId parameter.
   * 
   * @example
   * Image
   */
  targetType?: string;
  /**
   * @remarks
   * The ID of the vSwitch in the specified VPC.
   * 
   * This parameter is required when you migrate data over a VPC internal network.
   * 
   * @example
   * vsw-bp1ddbrxdlrcbim46****
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The expiration time of the migration task. Valid values: 7 days to 90 days after the migration task is created.
   * 
   * - The expiration time must follow the ISO 8601 standard and use the UTC+0 time zone. The format is YYYY-MM-DDThh:mm:ssZ. For example, 2018-01-01T12:00:00Z specifies 20:00:00 on January 1, 2018 (UTC+8).
   * - If the expiration time is left empty, the task is valid indefinitely.
   * - After a task expires, it is marked as Expired and retained for 7 days. The system automatically cleans up the task after 7 days.
   * 
   * Default value: 30 days after the migration task is created. This indicates that the default validity period of the migration task is 30 days after creation.
   * 
   * @example
   * 2019-06-04T13:35:00Z
   */
  validTime?: string;
  /**
   * @remarks
   * The ID of the virtual private cloud (VPC) that is configured with Express Connect or a VPN gateway.
   * 
   * @example
   * vpc-bp1vwnn14rqpyiczj****
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      containerNamespace: 'ContainerNamespace',
      containerRepository: 'ContainerRepository',
      containerTag: 'ContainerTag',
      dataDisk: 'DataDisk',
      description: 'Description',
      disks: 'Disks',
      frequency: 'Frequency',
      imageName: 'ImageName',
      instanceId: 'InstanceId',
      instanceRamRole: 'InstanceRamRole',
      instanceType: 'InstanceType',
      jobType: 'JobType',
      launchParameters: 'LaunchParameters',
      launchTemplateId: 'LaunchTemplateId',
      launchTemplateVersion: 'LaunchTemplateVersion',
      licenseType: 'LicenseType',
      maxNumberOfImageToKeep: 'MaxNumberOfImageToKeep',
      name: 'Name',
      netMode: 'NetMode',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      replicationParameters: 'ReplicationParameters',
      resourceGroupId: 'ResourceGroupId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      runOnce: 'RunOnce',
      scheduledStartTime: 'ScheduledStartTime',
      sourceId: 'SourceId',
      systemDiskPart: 'SystemDiskPart',
      systemDiskSize: 'SystemDiskSize',
      tag: 'Tag',
      targetType: 'TargetType',
      vSwitchId: 'VSwitchId',
      validTime: 'ValidTime',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      containerNamespace: 'string',
      containerRepository: 'string',
      containerTag: 'string',
      dataDisk: { 'type': 'array', 'itemType': CreateReplicationJobRequestDataDisk },
      description: 'string',
      disks: CreateReplicationJobRequestDisks,
      frequency: 'number',
      imageName: 'string',
      instanceId: 'string',
      instanceRamRole: 'string',
      instanceType: 'string',
      jobType: 'number',
      launchParameters: 'string',
      launchTemplateId: 'string',
      launchTemplateVersion: 'string',
      licenseType: 'string',
      maxNumberOfImageToKeep: 'number',
      name: 'string',
      netMode: 'number',
      ownerId: 'number',
      regionId: 'string',
      replicationParameters: 'string',
      resourceGroupId: 'string',
      resourceOwnerAccount: 'string',
      runOnce: 'boolean',
      scheduledStartTime: 'string',
      sourceId: 'string',
      systemDiskPart: { 'type': 'array', 'itemType': CreateReplicationJobRequestSystemDiskPart },
      systemDiskSize: 'number',
      tag: { 'type': 'array', 'itemType': CreateReplicationJobRequestTag },
      targetType: 'string',
      vSwitchId: 'string',
      validTime: 'string',
      vpcId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.dataDisk)) {
      $dara.Model.validateArray(this.dataDisk);
    }
    if(this.disks && typeof (this.disks as any).validate === 'function') {
      (this.disks as any).validate();
    }
    if(Array.isArray(this.systemDiskPart)) {
      $dara.Model.validateArray(this.systemDiskPart);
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

