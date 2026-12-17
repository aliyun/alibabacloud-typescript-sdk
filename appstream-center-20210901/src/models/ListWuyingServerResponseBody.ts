// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListWuyingServerResponseBodyWuyingServerListDataDisk extends $dara.Model {
  /**
   * @remarks
   * The data cloud disk category.
   * 
   * @example
   * cloud_auto
   */
  dataDiskCategory?: string;
  /**
   * @remarks
   * The data cloud disk ID.
   * 
   * @example
   * d-bp1234567890abcde
   */
  dataDiskId?: string;
  /**
   * @remarks
   * The data cloud disk sequence number.
   * 
   * @example
   * 1
   */
  dataDiskNo?: string;
  /**
   * @remarks
   * The data cloud disk performance level.
   * 
   * @example
   * PL0
   */
  dataDiskPerformanceLevel?: string;
  /**
   * @remarks
   * The data cloud disk size in GB.
   * 
   * @example
   * 200
   */
  dataDiskSize?: number;
  static names(): { [key: string]: string } {
    return {
      dataDiskCategory: 'DataDiskCategory',
      dataDiskId: 'DataDiskId',
      dataDiskNo: 'DataDiskNo',
      dataDiskPerformanceLevel: 'DataDiskPerformanceLevel',
      dataDiskSize: 'DataDiskSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataDiskCategory: 'string',
      dataDiskId: 'string',
      dataDiskNo: 'string',
      dataDiskPerformanceLevel: 'string',
      dataDiskSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWuyingServerResponseBodyWuyingServerListInstanceInfoList extends $dara.Model {
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * p-0ceitx****c5
   */
  instanceId?: string;
  /**
   * @remarks
   * The ID of the elastic network interface (ENI).
   * 
   * @example
   * eni-uf65b****dfnt3wb
   */
  networkInterfaceId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      networkInterfaceId: 'NetworkInterfaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      networkInterfaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWuyingServerResponseBodyWuyingServerListPrivateIpSets extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the IP address is the primary private IP address. A value of true indicates the primary private IP address, and a value of false indicates a secondary private IP address.
   * 
   * @example
   * true
   */
  primary?: boolean;
  /**
   * @remarks
   * The private IP address.
   * 
   * @example
   * 10.0.0.1
   */
  privateIpAddress?: string;
  static names(): { [key: string]: string } {
    return {
      primary: 'Primary',
      privateIpAddress: 'PrivateIpAddress',
    };
  }

  static types(): { [key: string]: any } {
    return {
      primary: 'boolean',
      privateIpAddress: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWuyingServerResponseBodyWuyingServerListServerInstanceTypeInfo extends $dara.Model {
  /**
   * @remarks
   * The number of vCPUs.
   * 
   * @example
   * 96
   */
  cpu?: string;
  /**
   * @remarks
   * The number of GPUs.
   * 
   * @example
   * 4
   */
  gpu?: string;
  /**
   * @remarks
   * The GPU memory size in MB.
   * 
   * @example
   * 196608
   */
  gpuMemory?: number;
  /**
   * @remarks
   * The GPU specifications.
   * 
   * @example
   * NVIDIA T4
   */
  gpuSpec?: string;
  /**
   * @remarks
   * The memory size in MB.
   * 
   * @example
   * 393216
   */
  memory?: number;
  /**
   * @remarks
   * The workstation specification.
   * 
   * @example
   * eds.proworkstation_flagship_elite_ne.96c384g.192g4x
   */
  serverInstanceType?: string;
  static names(): { [key: string]: string } {
    return {
      cpu: 'Cpu',
      gpu: 'Gpu',
      gpuMemory: 'GpuMemory',
      gpuSpec: 'GpuSpec',
      memory: 'Memory',
      serverInstanceType: 'ServerInstanceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cpu: 'string',
      gpu: 'string',
      gpuMemory: 'number',
      gpuSpec: 'string',
      memory: 'number',
      serverInstanceType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWuyingServerResponseBodyWuyingServerListServerModelInfo extends $dara.Model {
  /**
   * @remarks
   * The default inference engine in the deployment configuration.
   * 
   * @example
   * vLLM
   */
  inferenceEngine?: string;
  /**
   * @remarks
   * The list of model input modalities.
   * 
   * @example
   * ["text"]
   */
  inputModalities?: string[];
  /**
   * @remarks
   * The maximum context length in the runtime configuration, measured in tokens.
   * 
   * @example
   * 16384
   */
  maxModelLen?: number;
  /**
   * @remarks
   * The maximum concurrency in the runtime configuration.
   * 
   * @example
   * 4
   */
  maxNumSeqs?: number;
  /**
   * @remarks
   * The model access method. Valid values: Normal for standard access and Lan for LAN access.
   * 
   * @example
   * Lan
   */
  modelAccessMethod?: string;
  /**
   * @remarks
   * The ID of the real model associated with the workspace.
   * 
   * @example
   * demo-model
   */
  modelId?: string;
  /**
   * @remarks
   * The display name of the model.
   * 
   * @example
   * Sample model
   */
  modelName?: string;
  /**
   * @remarks
   * The model service inference status reported by the unique persistent session of the workspace. This field is omitted when no status is available.
   * 
   * @example
   * Running
   */
  modelServiceInferenceStatus?: string;
  /**
   * @remarks
   * The list of model output modalities.
   * 
   * @example
   * ["text"]
   */
  outputModalities?: string[];
  /**
   * @remarks
   * The model runtime parameters saved during workspace creation. The key names and JSON value types are returned based on the purchased specifications.
   * 
   * @example
   * {"serviceType":"ref2va","steps":20}
   */
  runConfig?: { [key: string]: any };
  /**
   * @remarks
   * The custom model ID used when accessing the model service.
   * 
   * @example
   * demo-model
   */
  servedModelName?: string;
  static names(): { [key: string]: string } {
    return {
      inferenceEngine: 'InferenceEngine',
      inputModalities: 'InputModalities',
      maxModelLen: 'MaxModelLen',
      maxNumSeqs: 'MaxNumSeqs',
      modelAccessMethod: 'ModelAccessMethod',
      modelId: 'ModelId',
      modelName: 'ModelName',
      modelServiceInferenceStatus: 'ModelServiceInferenceStatus',
      outputModalities: 'OutputModalities',
      runConfig: 'RunConfig',
      servedModelName: 'ServedModelName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      inferenceEngine: 'string',
      inputModalities: { 'type': 'array', 'itemType': 'string' },
      maxModelLen: 'number',
      maxNumSeqs: 'number',
      modelAccessMethod: 'string',
      modelId: 'string',
      modelName: 'string',
      modelServiceInferenceStatus: 'string',
      outputModalities: { 'type': 'array', 'itemType': 'string' },
      runConfig: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      servedModelName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.inputModalities)) {
      $dara.Model.validateArray(this.inputModalities);
    }
    if(Array.isArray(this.outputModalities)) {
      $dara.Model.validateArray(this.outputModalities);
    }
    if(this.runConfig) {
      $dara.Model.validateMap(this.runConfig);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWuyingServerResponseBodyWuyingServerListSessions extends $dara.Model {
  /**
   * @remarks
   * The start time of the session in ISO 8601 format.
   * 
   * @example
   * 2026-01-01T08:00:00Z
   */
  resourceSessionStartTime?: string;
  /**
   * @remarks
   * The user ID.
   * 
   * @example
   * user1
   */
  userId?: string;
  static names(): { [key: string]: string } {
    return {
      resourceSessionStartTime: 'ResourceSessionStartTime',
      userId: 'UserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceSessionStartTime: 'string',
      userId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWuyingServerResponseBodyWuyingServerList extends $dara.Model {
  /**
   * @remarks
   * The status of adding the instance to a virtual node pool.
   * 
   * @example
   * Added
   */
  addVirtualNodePoolStatus?: string;
  /**
   * @remarks
   * The tenant UID.
   * 
   * @example
   * 1234567890123456
   */
  aliUid?: number;
  /**
   * @remarks
   * The bandwidth in Mbps.
   * 
   * @example
   * 10
   */
  bandwidth?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  bizRegionId?: string;
  /**
   * @remarks
   * The billing method.
   * 
   * @example
   * PrePaid
   */
  chargeType?: string;
  /**
   * @remarks
   * The creation time in ISO 8601 format.
   * 
   * @example
   * 2025-08-02T16:52:11.000+00:00
   */
  createTime?: string;
  /**
   * @remarks
   * The list of data cloud disks.
   */
  dataDisk?: ListWuyingServerResponseBodyWuyingServerListDataDisk[];
  /**
   * @remarks
   * The maximum number of private IP addresses per elastic network interface (ENI), including the primary IP address.
   * 
   * @example
   * 10
   */
  eniPrivateIpAddressQuantity?: number;
  /**
   * @remarks
   * The eRDMA activation status. Valid values: disabled, enabling, enabled, and failed.
   * 
   * @example
   * enabled
   */
  erdmaStatus?: string;
  /**
   * @remarks
   * The expiration time in ISO 8601 format.
   * 
   * @example
   * 2025-09-03T16:00:00.000+00:00
   */
  expiredTime?: string;
  /**
   * @remarks
   * The FOTA version.
   * 
   * @example
   * 2.0.0
   */
  fotaVersion?: string;
  /**
   * @remarks
   * The image ID.
   * 
   * @example
   * imgc-06****oagaev
   */
  imageId?: string;
  /**
   * @remarks
   * The image name.
   * 
   * @example
   * Alibaba Cloud Linux 3.2104 LTS 64-bit
   */
  imageName?: string;
  /**
   * @remarks
   * The list of workspace instances.
   */
  instanceInfoList?: ListWuyingServerResponseBodyWuyingServerListInstanceInfoList[];
  /**
   * @remarks
   * The maximum price for a spot instance.
   * 
   * @example
   * 0.5
   */
  maxPrice?: number;
  /**
   * @remarks
   * The internal IP address.
   * 
   * @example
   * 10.80.21.149
   */
  networkInterfaceIp?: string;
  /**
   * @remarks
   * The office network ID.
   * 
   * @example
   * cn-hangzhou+dir-1b****ayv2
   */
  officeSiteId?: string;
  /**
   * @remarks
   * The office network name.
   * 
   * @example
   * exampleOfficeSite
   */
  officeSiteName?: string;
  /**
   * @remarks
   * The office network type.
   * 
   * @example
   * SIMPLE
   */
  officeSiteType?: string;
  /**
   * @remarks
   * The operating system type.
   * 
   * @example
   * Linux
   */
  osType?: string;
  /**
   * @remarks
   * The list of policy group IDs.
   */
  policyGroupIdList?: string[];
  /**
   * @remarks
   * The set of private IP addresses, including the primary and secondary IP addresses.
   */
  privateIpSets?: ListWuyingServerResponseBodyWuyingServerListPrivateIpSets[];
  /**
   * @remarks
   * The status of the resource session.
   * 
   * @example
   * Connected
   */
  resourceSessionStatus?: string;
  /**
   * @remarks
   * The list of security group IDs.
   */
  securityGroupIds?: string[];
  /**
   * @remarks
   * The instance specifications.
   */
  serverInstanceTypeInfo?: ListWuyingServerResponseBodyWuyingServerListServerInstanceTypeInfo;
  /**
   * @remarks
   * The model workspace information. This parameter is returned when a real model ID is configured for the delivery group.
   */
  serverModelInfo?: ListWuyingServerResponseBodyWuyingServerListServerModelInfo;
  /**
   * @remarks
   * The list of sessions.
   */
  sessions?: ListWuyingServerResponseBodyWuyingServerListSessions[];
  /**
   * @remarks
   * The workstation status.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  /**
   * @remarks
   * The sub-payment method.
   * 
   * @example
   * spot
   */
  subPayType?: string;
  /**
   * @remarks
   * Whether ASP streaming connection is supported.
   * 
   * @example
   * true
   */
  supportASP?: boolean;
  /**
   * @remarks
   * The system cloud disk category.
   * 
   * @example
   * cloud_auto
   */
  systemDiskCategory?: string;
  /**
   * @remarks
   * The ID of the system cloud disk.
   * 
   * @example
   * d-bp1234567890abcde
   */
  systemDiskId?: string;
  /**
   * @remarks
   * The system cloud disk performance level.
   * 
   * @example
   * PL0
   */
  systemDiskPerformanceLevel?: string;
  /**
   * @remarks
   * The system cloud disk size in GB.
   * 
   * @example
   * 100
   */
  systemDiskSize?: number;
  /**
   * @remarks
   * The ID of the scheduled task group.
   * 
   * @example
   * tg-bp1234567890abcde
   */
  timerGroupId?: string;
  /**
   * @remarks
   * The list of authorized users.
   */
  users?: string[];
  /**
   * @remarks
   * The IP address of the Virtual Kubelet node.
   * 
   * @example
   * 10.0.0.100
   */
  virtualKubeletIp?: string;
  /**
   * @remarks
   * The virtual node pool ID.
   * 
   * @example
   * vnp-bp1234567890abcde
   */
  virtualNodePoolId?: string;
  /**
   * @remarks
   * Indicates whether a Virtual Kubelet upgrade is required.
   */
  vkUpgradeNeeded?: boolean;
  /**
   * @remarks
   * The Virtual Kubelet version.
   * 
   * @example
   * 1.0.0
   */
  vkVersion?: string;
  /**
   * @remarks
   * The workstation ID.
   * 
   * @example
   * ws-0byd****8wn2lwi
   */
  wuyingServerId?: string;
  /**
   * @remarks
   * The workstation name.
   * 
   * @example
   * exampleServerName
   */
  wuyingServerName?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-h
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      addVirtualNodePoolStatus: 'AddVirtualNodePoolStatus',
      aliUid: 'AliUid',
      bandwidth: 'Bandwidth',
      bizRegionId: 'BizRegionId',
      chargeType: 'ChargeType',
      createTime: 'CreateTime',
      dataDisk: 'DataDisk',
      eniPrivateIpAddressQuantity: 'EniPrivateIpAddressQuantity',
      erdmaStatus: 'ErdmaStatus',
      expiredTime: 'ExpiredTime',
      fotaVersion: 'FotaVersion',
      imageId: 'ImageId',
      imageName: 'ImageName',
      instanceInfoList: 'InstanceInfoList',
      maxPrice: 'MaxPrice',
      networkInterfaceIp: 'NetworkInterfaceIp',
      officeSiteId: 'OfficeSiteId',
      officeSiteName: 'OfficeSiteName',
      officeSiteType: 'OfficeSiteType',
      osType: 'OsType',
      policyGroupIdList: 'PolicyGroupIdList',
      privateIpSets: 'PrivateIpSets',
      resourceSessionStatus: 'ResourceSessionStatus',
      securityGroupIds: 'SecurityGroupIds',
      serverInstanceTypeInfo: 'ServerInstanceTypeInfo',
      serverModelInfo: 'ServerModelInfo',
      sessions: 'Sessions',
      status: 'Status',
      subPayType: 'SubPayType',
      supportASP: 'SupportASP',
      systemDiskCategory: 'SystemDiskCategory',
      systemDiskId: 'SystemDiskId',
      systemDiskPerformanceLevel: 'SystemDiskPerformanceLevel',
      systemDiskSize: 'SystemDiskSize',
      timerGroupId: 'TimerGroupId',
      users: 'Users',
      virtualKubeletIp: 'VirtualKubeletIp',
      virtualNodePoolId: 'VirtualNodePoolId',
      vkUpgradeNeeded: 'VkUpgradeNeeded',
      vkVersion: 'VkVersion',
      wuyingServerId: 'WuyingServerId',
      wuyingServerName: 'WuyingServerName',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addVirtualNodePoolStatus: 'string',
      aliUid: 'number',
      bandwidth: 'number',
      bizRegionId: 'string',
      chargeType: 'string',
      createTime: 'string',
      dataDisk: { 'type': 'array', 'itemType': ListWuyingServerResponseBodyWuyingServerListDataDisk },
      eniPrivateIpAddressQuantity: 'number',
      erdmaStatus: 'string',
      expiredTime: 'string',
      fotaVersion: 'string',
      imageId: 'string',
      imageName: 'string',
      instanceInfoList: { 'type': 'array', 'itemType': ListWuyingServerResponseBodyWuyingServerListInstanceInfoList },
      maxPrice: 'number',
      networkInterfaceIp: 'string',
      officeSiteId: 'string',
      officeSiteName: 'string',
      officeSiteType: 'string',
      osType: 'string',
      policyGroupIdList: { 'type': 'array', 'itemType': 'string' },
      privateIpSets: { 'type': 'array', 'itemType': ListWuyingServerResponseBodyWuyingServerListPrivateIpSets },
      resourceSessionStatus: 'string',
      securityGroupIds: { 'type': 'array', 'itemType': 'string' },
      serverInstanceTypeInfo: ListWuyingServerResponseBodyWuyingServerListServerInstanceTypeInfo,
      serverModelInfo: ListWuyingServerResponseBodyWuyingServerListServerModelInfo,
      sessions: { 'type': 'array', 'itemType': ListWuyingServerResponseBodyWuyingServerListSessions },
      status: 'string',
      subPayType: 'string',
      supportASP: 'boolean',
      systemDiskCategory: 'string',
      systemDiskId: 'string',
      systemDiskPerformanceLevel: 'string',
      systemDiskSize: 'number',
      timerGroupId: 'string',
      users: { 'type': 'array', 'itemType': 'string' },
      virtualKubeletIp: 'string',
      virtualNodePoolId: 'string',
      vkUpgradeNeeded: 'boolean',
      vkVersion: 'string',
      wuyingServerId: 'string',
      wuyingServerName: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.dataDisk)) {
      $dara.Model.validateArray(this.dataDisk);
    }
    if(Array.isArray(this.instanceInfoList)) {
      $dara.Model.validateArray(this.instanceInfoList);
    }
    if(Array.isArray(this.policyGroupIdList)) {
      $dara.Model.validateArray(this.policyGroupIdList);
    }
    if(Array.isArray(this.privateIpSets)) {
      $dara.Model.validateArray(this.privateIpSets);
    }
    if(Array.isArray(this.securityGroupIds)) {
      $dara.Model.validateArray(this.securityGroupIds);
    }
    if(this.serverInstanceTypeInfo && typeof (this.serverInstanceTypeInfo as any).validate === 'function') {
      (this.serverInstanceTypeInfo as any).validate();
    }
    if(this.serverModelInfo && typeof (this.serverModelInfo as any).validate === 'function') {
      (this.serverModelInfo as any).validate();
    }
    if(Array.isArray(this.sessions)) {
      $dara.Model.validateArray(this.sessions);
    }
    if(Array.isArray(this.users)) {
      $dara.Model.validateArray(this.users);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListWuyingServerResponseBody extends $dara.Model {
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 1CBAFFAB-B697-4049-A9B1-67E1FC5F****
   */
  requestId?: string;
  /**
   * @remarks
   * The total count.
   * 
   * @example
   * 15
   */
  totalCount?: number;
  /**
   * @remarks
   * The list of workstation information.
   */
  wuyingServerList?: ListWuyingServerResponseBodyWuyingServerList[];
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
      wuyingServerList: 'WuyingServerList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
      wuyingServerList: { 'type': 'array', 'itemType': ListWuyingServerResponseBodyWuyingServerList },
    };
  }

  validate() {
    if(Array.isArray(this.wuyingServerList)) {
      $dara.Model.validateArray(this.wuyingServerList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

