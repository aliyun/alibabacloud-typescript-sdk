// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyReplicationJobAttributeRequestDataDiskPart extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable block replication for partition N on target data cloud disk N. Valid values:
   * - true
   * - false
   * 
   * @example
   * true
   */
  block?: boolean;
  /**
   * @remarks
   * The device identifier of partition N on target data cloud disk N.
   * > For the actual value of N, refer to the partition device identifier of the migration source.
   * 
   * @example
   * 0_1
   */
  device?: string;
  /**
   * @remarks
   * The size of partition N on target data cloud disk N. Unit: bytes. Default value: the size of the corresponding partition on the source data cloud disk.
   * > The size of a partition cannot exceed the size of the data cloud disk, and the total size of all partitions on the same data cloud disk cannot exceed the size of the data cloud disk.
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

export class ModifyReplicationJobAttributeRequestDataDisk extends $dara.Model {
  /**
   * @remarks
   * The index of the data cloud disk on the target ECS instance. Valid values: 1 to 16.
   * 
   * The initial value is 1.
   * 
   * > You can only create target data cloud disks for data cloud disks that exist on the source server.
   * 
   * @example
   * 1
   */
  index?: number;
  /**
   * @remarks
   * The partition list.
   */
  part?: ModifyReplicationJobAttributeRequestDataDiskPart[];
  /**
   * @remarks
   * The size of the data cloud disk on the target ECS instance. Unit: GiB. Valid values: 20 to 32768.
   * 
   * > The value of this parameter must be greater than the actual used space of the data cloud disk on the source server. For example, if the source data cloud disk is 500 GiB in size and 100 GiB is actually used, the value of this parameter must be greater than 100 GiB.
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
      part: { 'type': 'array', 'itemType': ModifyReplicationJobAttributeRequestDataDiskPart },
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

export class ModifyReplicationJobAttributeRequestSystemDiskPart extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable block replication for partition N on the target system cloud disk. Valid values:
   * - true
   * - false
   * 
   * @example
   * true
   */
  block?: boolean;
  /**
   * @remarks
   * The device identifier of partition N on the target system cloud disk.
   * > For the actual value of N, refer to the partition device identifier of the migration source.
   * 
   * @example
   * 0_1
   */
  device?: string;
  /**
   * @remarks
   * The size of partition N on the target system cloud disk. Unit: bytes. Default value: the size of the corresponding partition on the source system cloud disk.
   * > The size of a partition cannot exceed the size of the system cloud disk, and the total size of all partitions on the system cloud disk cannot exceed the size of the system cloud disk.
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

export class ModifyReplicationJobAttributeRequest extends $dara.Model {
  /**
   * @remarks
   * The Docker namespace. For more information about Docker container images, see [Container Registry](https://help.aliyun.com/document_detail/60744.html).
   * 
   * @example
   * testNamespace
   */
  containerNamespace?: string;
  /**
   * @remarks
   * The Docker image repository. For more information about Docker container images, see [Container Registry](https://help.aliyun.com/document_detail/60744.html).
   * 
   * @example
   * testRepository
   */
  containerRepository?: string;
  /**
   * @remarks
   * The Docker image tag. For more information about Docker container images, see [Container Registry](https://help.aliyun.com/document_detail/60744.html).
   * 
   * @example
   * CentOS:v1
   */
  containerTag?: string;
  /**
   * @remarks
   * The list of data cloud disks.
   */
  dataDisk?: ModifyReplicationJobAttributeRequestDataDisk[];
  /**
   * @remarks
   * The description of the migration task. The description must be 2 to 128 characters in length and start with a letter or a Chinese character. It cannot start with `http://` or `https://`. It can contain digits, colons (:), underscores (_), and hyphens (-).
   * 
   * @example
   * This_is_my_migration_task
   */
  description?: string;
  /**
   * @remarks
   * The interval at which the incremental migration task runs. Unit: hours. Valid values: 1 to 168.
   * 
   * This parameter is required when the `RunOnce` parameter is set to false.
   * 
   * @example
   * 10
   */
  frequency?: number;
  /**
   * @remarks
   * The name of the destination image delivered by the migration task. The name of the destination image must meet the following requirements:
   * 
   * - The image name must be unique within the same Alibaba Cloud region.
   * - It must be 2 to 128 characters in length, must start with a letter or a Chinese character, and cannot start with `http://` or `https://`. It can contain digits, half-width colons (:), underscores (_), and hyphens (-).
   * 
   * > If an image with the same name already exists in the current region when the migration task is running, the system automatically appends the migration task ID (JobId) to the image name as a suffix, such as ImageName-JobId.
   * 
   * @example
   * testAliCloudImageName
   */
  imageName?: string;
  /**
   * @remarks
   * The target instance ID.
   * 
   * @example
   * i-bp1f1dvfto1sigz5****
   */
  instanceId?: string;
  /**
   * @remarks
   * The name of the RAM role for the instance.
   * 
   * @example
   * SMCAdmin
   */
  instanceRamRole?: string;
  /**
   * @remarks
   * The instance type of the intermediate instance.
   * 
   * You can call the [DescribeInstanceTypes](https://help.aliyun.com/document_detail/25620.html) operation to query the instance types provided by Elastic Compute Service (ECS) servers.
   * 
   * - If you specify this parameter, the system uses this instance type to create the intermediate instance. If the inventory of this instance type is insufficient, the migration task fails to be created.
   * - If you do not specify this parameter, the system by default selects an instance type in a specific order to create the intermediate instance. For more information, see [SMC FAQ: What are the instance types of intermediate instances?](https://help.aliyun.com/document_detail/121707.html).
   * 
   * @example
   * ecs.c5.large
   */
  instanceType?: string;
  /**
   * @remarks
   * The ID of the migration task.
   * 
   * This parameter is required.
   * 
   * @example
   * j-bp19vlwm0tyigbmj****
   */
  jobId?: string;
  /**
   * @remarks
   * The LaunchParameters parameter takes effect only when TargetType is set to NewInstance.
   * 
   * @example
   * {     "regionId": "cn-hangzhou",     "zoneId": "cn-hangzhou-i",     "instanceType": "ecs.c5.large",     "diskCategory": "cloud_essd",     "diskPerformanceLevel": "PL0",     "diskEncrypted": true,     "vpcId": "vpc-xxx",     "vSwitchId": "vsw-xxx",     "securityGroupId": "sg-xxx",     "internetMaxBandwidthOut": 10,     "ipStrategy":"auto",     "autoStart": true }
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
   * Latest
   */
  launchTemplateVersion?: string;
  /**
   * @remarks
   * The maximum number of images retained by default for the incremental migration task. Valid values: 1 to 10.
   * 
   * This parameter is required when the `RunOnce` parameter is set to false.
   * 
   * @example
   * 5
   */
  maxNumberOfImageToKeep?: number;
  /**
   * @remarks
   * The name of the migration task. The name must meet the following requirements:
   * 
   * - The task name must be unique.
   * - The name must be 2 to 128 characters in length. It must start with a letter or a Chinese character and cannot start with `http://` or `https://`. It can contain digits, colons (:), underscores (_), and hyphens (-).
   * 
   * @example
   * testMigrationTaskName
   */
  name?: string;
  /**
   * @remarks
   * The network mode for data transmission. Valid values:
   * 
   * - 0: Internet transmission mode. This mode requires that your source server can access the Internet. Migration data is transmitted over the Internet.
   * - 2: Internal network transmission mode. If you select this mode, you must specify the VSwitchId parameter. The VpcId parameter is optional because the service can query it internally through an API operation.
   * 
   * @example
   * 0
   */
  netMode?: number;
  ownerId?: number;
  /**
   * @remarks
   * The parameter information of the replication driver. The parameter information is a JSON-formatted key-value pair with fixed keys. Maximum length: 2,048 characters.
   * 
   * A replication driver is a tool used to replicate data from the source server to the intermediate instance. Different replication drivers may support different parameters. The SMT replication driver currently supports the following parameters:
   * 
   * - bandwidth_limit: the bandwidth limit for transmission speed.
   * - compress_level: the compression ratio for transmission.
   * - checksum: specifies whether to enable checksum verification.
   * 
   * For the values of the replication driver, see the `SourceServers.ReplicationDriver` response parameter in [DescribeSourceServers](https://help.aliyun.com/document_detail/2402126.html).
   * 
   * @example
   * {"bandwidth_limit":0,"compress_level":1,"checksum":true}
   */
  replicationParameters?: string;
  resourceOwnerAccount?: string;
  /**
   * @remarks
   * The scheduled start time of the migration task. SMC automatically starts the migration task at the specified time.
   * 
   * The time must follow the ISO 8601 standard and use UTC. The format is YYYY-MM-DDThh:mm:ssZ. For example, 2018-01-01T12:00:00Z indicates 20:00:00 on January 1, 2018 (UTC+8).
   * 
   * > If the start time is left empty, SMC does not automatically start the migration task. You must call the [StartReplicationJob](https://help.aliyun.com/document_detail/121823.html) operation to start the task.
   * 
   * @example
   * 2019-06-04T13:35:00Z
   */
  scheduledStartTime?: string;
  /**
   * @remarks
   * The partition list of the system cloud disk.
   */
  systemDiskPart?: ModifyReplicationJobAttributeRequestSystemDiskPart[];
  /**
   * @remarks
   * The size of the system cloud disk on the target ECS instance. Unit: GiB. Valid values: 20 to 500.
   * 
   * > The value of this parameter must be greater than the actual used space of the system cloud disk on the source server. For example, if the source system cloud disk is 500 GiB in size and 100 GiB is actually used, the value of this parameter must be greater than 100 GiB.
   * 
   * @example
   * 50
   */
  systemDiskSize?: number;
  /**
   * @remarks
   * The target type for migration delivery. This parameter can only be modified before the migration task is started. Valid values:
   * - Image: After the migration succeeds, Server Migration Center (SMC) generates an Alibaba Cloud image for your source server. You can use this image to create an ECS instance to complete the migration to Alibaba Cloud.
   * - ContainerImage: After the migration succeeds, SMC generates a container image for your source server. You can use this image in Container Registry.
   * - TargetInstance: After the migration succeeds, SMC migrates your migration source directly to the target instance. When you set this parameter to TargetInstance, you must also specify the `InstanceId` parameter.
   * 
   * > - The value of this parameter is not case-sensitive.
   * - Windows and ARM-based operating systems do not support migration to container images.
   * 
   * @example
   * Image
   */
  targetType?: string;
  /**
   * @remarks
   * The ID of the vSwitch in the specified VPC.
   * 
   * @example
   * vsw-bp1ddbrxdlrcbim46****
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The expiration time of the migration task. Valid values: 7 days to 90 days after the migration task is created.
   * 
   * - The expiration time can only be modified when the migration task is in the Ready, Running, Stopped, InError, or Waiting state.
   * - The expiration time must follow the ISO 8601 standard and use UTC. The format is `YYYY-MM-DDThh:mm:ssZ`. For example, 2018-01-01T12:00:00Z indicates 20:00:00 on January 1, 2018 (UTC+8).
   * - If the expiration time is left empty, the task is valid indefinitely.
   * - After the task expires, it is marked as expired and retained for 7 days. The system automatically cleans it up after 7 days.
   * 
   * Default value: 30 days after the migration task is created, which means the default validity period of the migration task is 30 days after creation.
   * 
   * @example
   * 2019-06-04T13:35:00Z
   */
  validTime?: string;
  /**
   * @remarks
   * The ID of the VPC that is configured with Express Connect or a VPN gateway.
   * 
   * @example
   * vpc-bp1vwnn14rqpyiczj****
   */
  vpcId?: string;
  static names(): { [key: string]: string } {
    return {
      containerNamespace: 'ContainerNamespace',
      containerRepository: 'ContainerRepository',
      containerTag: 'ContainerTag',
      dataDisk: 'DataDisk',
      description: 'Description',
      frequency: 'Frequency',
      imageName: 'ImageName',
      instanceId: 'InstanceId',
      instanceRamRole: 'InstanceRamRole',
      instanceType: 'InstanceType',
      jobId: 'JobId',
      launchParameters: 'LaunchParameters',
      launchTemplateId: 'LaunchTemplateId',
      launchTemplateVersion: 'LaunchTemplateVersion',
      maxNumberOfImageToKeep: 'MaxNumberOfImageToKeep',
      name: 'Name',
      netMode: 'NetMode',
      ownerId: 'OwnerId',
      replicationParameters: 'ReplicationParameters',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      scheduledStartTime: 'ScheduledStartTime',
      systemDiskPart: 'SystemDiskPart',
      systemDiskSize: 'SystemDiskSize',
      targetType: 'TargetType',
      vSwitchId: 'VSwitchId',
      validTime: 'ValidTime',
      vpcId: 'VpcId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      containerNamespace: 'string',
      containerRepository: 'string',
      containerTag: 'string',
      dataDisk: { 'type': 'array', 'itemType': ModifyReplicationJobAttributeRequestDataDisk },
      description: 'string',
      frequency: 'number',
      imageName: 'string',
      instanceId: 'string',
      instanceRamRole: 'string',
      instanceType: 'string',
      jobId: 'string',
      launchParameters: 'string',
      launchTemplateId: 'string',
      launchTemplateVersion: 'string',
      maxNumberOfImageToKeep: 'number',
      name: 'string',
      netMode: 'number',
      ownerId: 'number',
      replicationParameters: 'string',
      resourceOwnerAccount: 'string',
      scheduledStartTime: 'string',
      systemDiskPart: { 'type': 'array', 'itemType': ModifyReplicationJobAttributeRequestSystemDiskPart },
      systemDiskSize: 'number',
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
    if(Array.isArray(this.systemDiskPart)) {
      $dara.Model.validateArray(this.systemDiskPart);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

