// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNodeGroupsResponseBodyDataNodeInfo extends $dara.Model {
  /**
   * @remarks
   * The node ID.
   * 
   * @example
   * cn-e1733d44-0
   */
  nodeId?: string;
  static names(): { [key: string]: string } {
    return {
      nodeId: 'NodeId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nodeId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNodeGroupsResponseBodyDataTags extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * k1
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * v1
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

export class DescribeNodeGroupsResponseBodyDataPreferredScaleOutZone extends $dara.Model {
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * @example
   * vsw-example-k
   */
  vswId?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-k
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      vswId: 'vswId',
      zoneId: 'zoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      vswId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNodeGroupsResponseBodyDataScaleOutZones extends $dara.Model {
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * @example
   * vsw-example-k
   */
  vswId?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-k
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      vswId: 'vswId',
      zoneId: 'zoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      vswId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNodeGroupsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The account status. Valid values:
   * - NORMAL: The account is in a normal state.
   * - OVERDUE: The account has an overdue payment.
   * 
   * @example
   * OVERDUE
   */
  accountStatus?: string;
  /**
   * @remarks
   * The architecture of the compute group. Valid values:
   * - onEci: Deployed based on Elastic Container Instance (ECI).
   * - onECS: Deployed based on Elastic Compute Service (ECS).
   * - onBareMetal: Deployed based on a bare metal resource pool.
   * 
   * @example
   * onEci
   */
  architecture?: string;
  /**
   * @remarks
   * The time when the compute group was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1742179008000
   */
  beginTime?: number;
  /**
   * @remarks
   * The ID of the instance associated with the bill. For the default compute groups (the FE compute group and the default BE compute group), the value is the instance ID. Otherwise, the value is the compute group ID.
   * 
   * @example
   * c-96f3bc7f04b2****
   */
  billingInstanceId?: string;
  /**
   * @remarks
   * The commodity code.
   * 
   * @example
   * emapreduce_starrockspost_public_cn
   */
  commodityCode?: string;
  /**
   * @remarks
   * The compute group type. Valid values:
   * 
   * - FE
   * - BE
   * - CN
   * - OBSERVER
   * - AGENT
   * 
   * @example
   * FE
   */
  componentType?: string;
  /**
   * @remarks
   * The number of compute units (CUs). A CU is the basic metering unit of the service. One CU consists of one CPU core and 4 GiB of memory. When SpecType is set to memory-enhanced instance family, one CU consists of one CPU core and 8 GiB of memory.
   * 
   * @example
   * 1
   */
  cu?: number;
  /**
   * @remarks
   * Indicates whether the compute group is the default compute group.
   * 
   * @example
   * true
   */
  defaultGroup?: boolean;
  /**
   * @remarks
   * The description of the compute group.
   * 
   * @example
   * ETL compute group
   */
  description?: string;
  /**
   * @remarks
   * The number of disks.
   * 
   * @example
   * 1
   */
  diskNumber?: number;
  /**
   * @remarks
   * The number of elastic nodes.
   * 
   * @example
   * 3
   */
  elasticNodeNumber?: number;
  /**
   * @remarks
   * Indicates whether public network access is enabled.
   * 
   * @example
   * false
   */
  enablePublicNetwork?: boolean;
  /**
   * @remarks
   * The endpoint of the compute group.
   * 
   * @example
   * be-c-79b0bb9f58ef****-internal.starrocks.aliyuncs.com
   */
  endpoint?: string;
  /**
   * @remarks
   * The time when the compute group expires. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1742179008000
   */
  expireTime?: number;
  /**
   * @remarks
   * The HTTP port of the compute group.
   * 
   * @example
   * 8030
   */
  httpPort?: number;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * c-96f3bc7f04b2****
   */
  instanceId?: string;
  /**
   * @remarks
   * The local SSD instance type of the node group. This value is valid only when the compute group is deployed based on ECS instances and SpecType is set to localSSD or bigData.
   * 
   * @example
   * local_ssd_4_4xlarge
   */
  localStorageInstanceType?: string;
  /**
   * @remarks
   * The ratio of memory size to the number of CUs. The value is 8 when SpecType is set to memory-enhanced instance family, and 4 for other specification types.
   * 
   * @example
   * 4
   */
  memoryCpuRatio?: number;
  /**
   * @remarks
   * The compute group ID.
   * 
   * @example
   * ng-5e2ba600fee3****
   */
  nodeGroupId?: string;
  /**
   * @remarks
   * The compute group name.
   * 
   * @example
   * ng_1
   */
  nodeGroupName?: string;
  /**
   * @remarks
   * The information about the nodes in the compute group.
   */
  nodeInfo?: DescribeNodeGroupsResponseBodyDataNodeInfo[];
  /**
   * @remarks
   * The billing method. Valid values:
   * <ol>
   * <li>prePaid: subscription.</li>
   * <li>postPaid: pay-as-you-go.</li>
   * </ol>
   * 
   * @example
   * prePaid
   */
  payType?: string;
  /**
   * @remarks
   * The public IP address. This parameter has a value only when EnablePublicNetwork is set to true.
   * 
   * @example
   * fe-c-79b0bb9f58ef****.starrocks.aliyuncs.com
   */
  publicAddress?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The number of nodes.
   * 
   * @example
   * 3
   */
  residentNodeNumber?: number;
  /**
   * @remarks
   * The running time of the compute group. Unit: seconds.
   * 
   * @example
   * 10000
   */
  runningTime?: number;
  /**
   * @remarks
   * The specification type of the compute group. Valid values:
   * - standard: Standard Edition.
   * - localSSD: Local SSD.
   * - bigData: Large-capacity storage.
   * - ramEnhanced: Memory-enhanced instance family.
   * - networkEnhanced: Network-enhanced.
   * 
   * @example
   * standard
   */
  specType?: string;
  /**
   * @remarks
   * The compute group status. Valid values:
   * 
   * - UNPAID: Unpaid.
   * - PAID: Paid.
   * - CREATING_FAILED: Creation failed.
   * - CREATING: Creating.
   * - RUNNING: Running.
   * - MODIFYING_CONFIG: Modifying configurations.
   * - MODIFYING_TIMEZONE: Modifying the time zone.
   * - ELASTIC_SCALING_OUT: Elastically scaling out.
   * - ELASTIC_SCALING_IN: Elastically scaling in.
   * - SCALING_OUT: Scaling out.
   * - RESTARTING: Restarting.
   * - SCALING_IN: Scaling in.
   * - SCALING_UP: Scaling up.
   * - SCALING_DOWN: Scaling down.
   * - UPGRADING: Upgrading.
   * - ENABLE_PUBLIC_NETWORK: Enabling public network access.
   * - DISABLE_PUBLIC_NETWORK: Disabling public network access.
   * - SWITCH_AZ: Switching zones.
   * - DISABLE: Disabled.
   * - DELETING: Deleting.
   * - DELETED: Deleted.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  /**
   * @remarks
   * The performance level (PL) of the cloud disk. Valid values:
   * - pl0: A single disk delivers up to 10,000 random read/write IOPS.
   * - pl1: A single disk delivers up to 50,000 random read/write IOPS.
   * - pl2: A single disk delivers up to 100,000 random read/write IOPS.
   * - pl3: A single disk delivers up to 1,000,000 random read/write IOPS.
   * 
   * @example
   * pl1
   */
  storagePerformanceLevel?: string;
  /**
   * @remarks
   * The storage size. Unit: GiB.
   * 
   * @example
   * 100
   */
  storageSize?: number;
  /**
   * @remarks
   * The list of tags.
   */
  tags?: DescribeNodeGroupsResponseBodyDataTags[];
  /**
   * @remarks
   * The target number of elastic nodes.
   * 
   * @example
   * 3
   */
  targetElasticNodeNumber?: number;
  /**
   * @remarks
   * The number of WAL disks per node in a dual-disk KV compute group.
   * 
   * @example
   * 1
   */
  walDiskNumber?: number;
  /**
   * @remarks
   * The ESSD performance level of the WAL disks in a dual-disk KV compute group.
   * 
   * @example
   * PL1
   */
  walStoragePerformanceLevel?: string;
  /**
   * @remarks
   * The capacity of a single WAL disk in a dual-disk KV compute group. Unit: GiB.
   * 
   * @example
   * 50
   */
  walStorageSize?: number;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-i
   */
  zoneId?: string;
  /**
   * @remarks
   * The ID of the data storage volume bound to the current KV compute group. This parameter is returned when you query a specific KV compute group and the request includes the storage volume ID.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000001
   */
  dataStorageVolumeId?: string;
  /**
   * @remarks
   * Indicates whether the compute group is associated with a managed KV storage volume.
   */
  managedKvStorage?: boolean;
  /**
   * @remarks
   * The preferred zone and vSwitch for scaling out the compute group.
   */
  preferredScaleOutZone?: DescribeNodeGroupsResponseBodyDataPreferredScaleOutZone;
  /**
   * @remarks
   * The list of zones and vSwitches available for scaling out the compute group.
   */
  scaleOutZones?: DescribeNodeGroupsResponseBodyDataScaleOutZones[];
  /**
   * @remarks
   * The ID of the WAL storage volume bound to the current KV compute group. This parameter is returned when you query a specific KV compute group and the request includes the storage volume ID.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000002
   */
  walStorageVolumeId?: string;
  /**
   * @remarks
   * The type of the compute group. Valid values: GENERAL, KV, OLAP_INTERNAL, OLAP_LAKE, MULTIMODAL_INTERNAL, and MULTIMODAL_LAKE.
   * 
   * @example
   * GENERAL
   */
  warehouseType?: string;
  static names(): { [key: string]: string } {
    return {
      accountStatus: 'AccountStatus',
      architecture: 'Architecture',
      beginTime: 'BeginTime',
      billingInstanceId: 'BillingInstanceId',
      commodityCode: 'CommodityCode',
      componentType: 'ComponentType',
      cu: 'Cu',
      defaultGroup: 'DefaultGroup',
      description: 'Description',
      diskNumber: 'DiskNumber',
      elasticNodeNumber: 'ElasticNodeNumber',
      enablePublicNetwork: 'EnablePublicNetwork',
      endpoint: 'Endpoint',
      expireTime: 'ExpireTime',
      httpPort: 'HttpPort',
      instanceId: 'InstanceId',
      localStorageInstanceType: 'LocalStorageInstanceType',
      memoryCpuRatio: 'MemoryCpuRatio',
      nodeGroupId: 'NodeGroupId',
      nodeGroupName: 'NodeGroupName',
      nodeInfo: 'NodeInfo',
      payType: 'PayType',
      publicAddress: 'PublicAddress',
      regionId: 'RegionId',
      residentNodeNumber: 'ResidentNodeNumber',
      runningTime: 'RunningTime',
      specType: 'SpecType',
      status: 'Status',
      storagePerformanceLevel: 'StoragePerformanceLevel',
      storageSize: 'StorageSize',
      tags: 'Tags',
      targetElasticNodeNumber: 'TargetElasticNodeNumber',
      walDiskNumber: 'WalDiskNumber',
      walStoragePerformanceLevel: 'WalStoragePerformanceLevel',
      walStorageSize: 'WalStorageSize',
      zoneId: 'ZoneId',
      dataStorageVolumeId: 'dataStorageVolumeId',
      managedKvStorage: 'managedKvStorage',
      preferredScaleOutZone: 'preferredScaleOutZone',
      scaleOutZones: 'scaleOutZones',
      walStorageVolumeId: 'walStorageVolumeId',
      warehouseType: 'warehouseType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountStatus: 'string',
      architecture: 'string',
      beginTime: 'number',
      billingInstanceId: 'string',
      commodityCode: 'string',
      componentType: 'string',
      cu: 'number',
      defaultGroup: 'boolean',
      description: 'string',
      diskNumber: 'number',
      elasticNodeNumber: 'number',
      enablePublicNetwork: 'boolean',
      endpoint: 'string',
      expireTime: 'number',
      httpPort: 'number',
      instanceId: 'string',
      localStorageInstanceType: 'string',
      memoryCpuRatio: 'number',
      nodeGroupId: 'string',
      nodeGroupName: 'string',
      nodeInfo: { 'type': 'array', 'itemType': DescribeNodeGroupsResponseBodyDataNodeInfo },
      payType: 'string',
      publicAddress: 'string',
      regionId: 'string',
      residentNodeNumber: 'number',
      runningTime: 'number',
      specType: 'string',
      status: 'string',
      storagePerformanceLevel: 'string',
      storageSize: 'number',
      tags: { 'type': 'array', 'itemType': DescribeNodeGroupsResponseBodyDataTags },
      targetElasticNodeNumber: 'number',
      walDiskNumber: 'number',
      walStoragePerformanceLevel: 'string',
      walStorageSize: 'number',
      zoneId: 'string',
      dataStorageVolumeId: 'string',
      managedKvStorage: 'boolean',
      preferredScaleOutZone: DescribeNodeGroupsResponseBodyDataPreferredScaleOutZone,
      scaleOutZones: { 'type': 'array', 'itemType': DescribeNodeGroupsResponseBodyDataScaleOutZones },
      walStorageVolumeId: 'string',
      warehouseType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.nodeInfo)) {
      $dara.Model.validateArray(this.nodeInfo);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    if(this.preferredScaleOutZone && typeof (this.preferredScaleOutZone as any).validate === 'function') {
      (this.preferredScaleOutZone as any).validate();
    }
    if(Array.isArray(this.scaleOutZones)) {
      $dara.Model.validateArray(this.scaleOutZones);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNodeGroupsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the access denial.
   * 
   * @example
   * {     "PolicyType": "AccountLevelIdentityBasedPolicy",     "AuthPrincipalOwnerId": "xxx",     "EncodedDiagnosticMessage": "xxx",     "AuthPrincipalType": "xxx",     "AuthPrincipalDisplayName": "xxx",     "NoPermissionType": "ImplicitDeny",     "AuthAction": "sr:xxx"   }
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The returned data.
   */
  data?: DescribeNodeGroupsResponseBodyData[];
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * InvalidParams
   */
  errCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Invalid params: [instance not exists].
   */
  errMessage?: string;
  /**
   * @remarks
   * The HTTP status code of the request.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * F285E0EC-E928-5E0B-B2C3-7F3FE42F2BE5
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * True
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of query results.
   * 
   * @example
   * 100
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      data: 'Data',
      errCode: 'ErrCode',
      errMessage: 'ErrMessage',
      httpStatusCode: 'HttpStatusCode',
      requestId: 'RequestId',
      success: 'Success',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      data: { 'type': 'array', 'itemType': DescribeNodeGroupsResponseBodyData },
      errCode: 'string',
      errMessage: 'string',
      httpStatusCode: 'number',
      requestId: 'string',
      success: 'boolean',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

