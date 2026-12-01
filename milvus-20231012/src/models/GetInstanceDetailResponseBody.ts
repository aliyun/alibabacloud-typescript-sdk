// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetInstanceDetailResponseBodyDataClusterInfoMilvusResourceInfoListPodsList extends $dara.Model {
  /**
   * @remarks
   * The pod ID.
   * 
   * @example
   * milvus-milvus-standalone-123abc456-7defg
   */
  podId?: string;
  /**
   * @remarks
   * The name of the pod.
   * 
   * @example
   * milvus-milvus-standalone-123abc456-7defg
   */
  podName?: string;
  static names(): { [key: string]: string } {
    return {
      podId: 'podId',
      podName: 'podName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      podId: 'string',
      podName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInstanceDetailResponseBodyDataClusterInfoMilvusResourceInfoList extends $dara.Model {
  /**
   * @remarks
   * The component type. Valid values:
   * - standalone
   * - proxy
   * - mix_coordinator
   * - query
   * - index
   * - data
   * 
   * @example
   * standalone
   */
  componentType?: string;
  /**
   * @remarks
   * The number of CUs.
   * 
   * @example
   * 8
   */
  cuNum?: number;
  /**
   * @remarks
   * The CU specification. Valid values:
   * * 4: 1 core corresponds to 4 GB.
   * * 8: 1 core corresponds to 8 GB.
   * 
   * @example
   * 4
   */
  cuRatio?: number;
  /**
   * @remarks
   * The disk size.
   * 
   * @example
   * 100
   */
  diskSize?: number;
  /**
   * @remarks
   * The disk type.
   * 
   * @example
   * essd
   */
  diskType?: string;
  /**
   * @remarks
   * The billing method of the component.
   * 
   * @example
   * postPaid
   */
  payType?: string;
  /**
   * @remarks
   * The number of replicas.
   * 
   * @example
   * 2
   */
  replica?: number;
  /**
   * @remarks
   * The ID of the zone where the component is deployed.
   * 
   * @example
   * cn-shanghai-f
   */
  zoneId?: string;
  /**
   * @remarks
   * Specifies whether the data cloud disk is enabled.
   * 
   * @example
   * true
   */
  dataDiskEnabled?: boolean;
  /**
   * @remarks
   * The capacity of the data cloud disk, in GiB.
   * 
   * @example
   * 100
   */
  dataDiskSize?: number;
  /**
   * @remarks
   * The storage class of the data cloud disk.
   * 
   * @example
   * alicloud-disk-essd-pl1
   */
  dataDiskStorageClass?: string;
  /**
   * @remarks
   * The list of pods for the component.
   */
  podsList?: GetInstanceDetailResponseBodyDataClusterInfoMilvusResourceInfoListPodsList[];
  /**
   * @remarks
   * Specifies whether the DN/SN uses a local disk. If this parameter is not returned, the legacy storage policy is used.
   */
  serviceLocalDisk?: boolean;
  static names(): { [key: string]: string } {
    return {
      componentType: 'ComponentType',
      cuNum: 'CuNum',
      cuRatio: 'CuRatio',
      diskSize: 'DiskSize',
      diskType: 'DiskType',
      payType: 'PayType',
      replica: 'Replica',
      zoneId: 'ZoneId',
      dataDiskEnabled: 'dataDiskEnabled',
      dataDiskSize: 'dataDiskSize',
      dataDiskStorageClass: 'dataDiskStorageClass',
      podsList: 'podsList',
      serviceLocalDisk: 'serviceLocalDisk',
    };
  }

  static types(): { [key: string]: any } {
    return {
      componentType: 'string',
      cuNum: 'number',
      cuRatio: 'number',
      diskSize: 'number',
      diskType: 'string',
      payType: 'string',
      replica: 'number',
      zoneId: 'string',
      dataDiskEnabled: 'boolean',
      dataDiskSize: 'number',
      dataDiskStorageClass: 'string',
      podsList: { 'type': 'array', 'itemType': GetInstanceDetailResponseBodyDataClusterInfoMilvusResourceInfoListPodsList },
      serviceLocalDisk: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.podsList)) {
      $dara.Model.validateArray(this.podsList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInstanceDetailResponseBodyDataClusterInfo extends $dara.Model {
  /**
   * @remarks
   * The port of the Attu component.
   * 
   * @example
   * 3000
   */
  attuPort?: number;
  /**
   * @remarks
   * The HTTPS download URL for the CA certificate.
   * 
   * @example
   * https://example.com/ca.pem
   */
  caCertUrl?: string;
  /**
   * @remarks
   * The certificate trust type.
   * 
   * @example
   * privateCA
   */
  certificateTrust?: string;
  /**
   * @remarks
   * The public endpoint.
   * 
   * @example
   * c-123xxx-.milvus.aliyuncs.com
   */
  internetUrl?: string;
  /**
   * @remarks
   * The internal endpoint.
   * 
   * @example
   * c-123xxx-internal.milvus.aliyuncs.com
   */
  intranetUrl?: string;
  /**
   * @remarks
   * The resource details.
   */
  milvusResourceInfoList?: GetInstanceDetailResponseBodyDataClusterInfoMilvusResourceInfoList[];
  /**
   * @remarks
   * The size of data stored in OSS.
   * 
   * @example
   * 125.15 GB
   */
  ossStorageSize?: string;
  /**
   * @remarks
   * The timestamp for OSS storage metrics.
   * 
   * @example
   * 1718604000000
   */
  ossStorageTimestamp?: number;
  /**
   * @remarks
   * The proxy port.
   * 
   * @example
   * 19530
   */
  proxyPort?: number;
  /**
   * @remarks
   * The TLS public domain name.
   * 
   * @example
   * c-example.secure.milvus.aliyuncs.com
   */
  secureInternetUrl?: string;
  /**
   * @remarks
   * The TLS internal domain name.
   * 
   * @example
   * c-example-internal.secure.milvus.aliyuncs.com
   */
  secureIntranetUrl?: string;
  /**
   * @remarks
   * The TLS connection port.
   * 
   * @example
   * 443
   */
  secureProxyPort?: number;
  /**
   * @remarks
   * The total number of CUs.
   * 
   * @example
   * 24
   */
  totalCuNum?: number;
  /**
   * @remarks
   * The total number of disks.
   * 
   * @example
   * 500
   */
  totalDiskSize?: number;
  static names(): { [key: string]: string } {
    return {
      attuPort: 'AttuPort',
      caCertUrl: 'CaCertUrl',
      certificateTrust: 'CertificateTrust',
      internetUrl: 'InternetUrl',
      intranetUrl: 'IntranetUrl',
      milvusResourceInfoList: 'MilvusResourceInfoList',
      ossStorageSize: 'OssStorageSize',
      ossStorageTimestamp: 'OssStorageTimestamp',
      proxyPort: 'ProxyPort',
      secureInternetUrl: 'SecureInternetUrl',
      secureIntranetUrl: 'SecureIntranetUrl',
      secureProxyPort: 'SecureProxyPort',
      totalCuNum: 'TotalCuNum',
      totalDiskSize: 'TotalDiskSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attuPort: 'number',
      caCertUrl: 'string',
      certificateTrust: 'string',
      internetUrl: 'string',
      intranetUrl: 'string',
      milvusResourceInfoList: { 'type': 'array', 'itemType': GetInstanceDetailResponseBodyDataClusterInfoMilvusResourceInfoList },
      ossStorageSize: 'string',
      ossStorageTimestamp: 'number',
      proxyPort: 'number',
      secureInternetUrl: 'string',
      secureIntranetUrl: 'string',
      secureProxyPort: 'number',
      totalCuNum: 'number',
      totalDiskSize: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.milvusResourceInfoList)) {
      $dara.Model.validateArray(this.milvusResourceInfoList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInstanceDetailResponseBodyDataHighAvailability extends $dara.Model {
  /**
   * @remarks
   * The current active zone.
   * 
   * @example
   * primary
   */
  currentActiveAZ?: string;
  /**
   * @remarks
   * The high-availability mode.
   * 
   * @example
   * single
   */
  mode?: string;
  /**
   * @remarks
   * The primary zone ID in the high-availability deployment.
   * 
   * @example
   * cn-shanghai-f
   */
  primaryZoneId?: string;
  /**
   * @remarks
   * The secondary zone ID in the high-availability deployment.
   * 
   * @example
   * cn-shenzhen-e
   */
  secondaryZoneId?: string;
  static names(): { [key: string]: string } {
    return {
      currentActiveAZ: 'CurrentActiveAZ',
      mode: 'Mode',
      primaryZoneId: 'PrimaryZoneId',
      secondaryZoneId: 'SecondaryZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentActiveAZ: 'string',
      mode: 'string',
      primaryZoneId: 'string',
      secondaryZoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInstanceDetailResponseBodyDataMeasureConfig extends $dara.Model {
  /**
   * @remarks
   * The number of CUs for data nodes.
   * 
   * @example
   * 4
   */
  dataNodeCuNum?: number;
  /**
   * @remarks
   * The number of replicas for data nodes.
   * 
   * @example
   * 2
   */
  dataNodeReplica?: number;
  /**
   * @remarks
   * The number of CUs for index nodes.
   * 
   * @example
   * 4
   */
  indexNodeCuNum?: number;
  /**
   * @remarks
   * The number of replicas for index nodes.
   * 
   * @example
   * 2
   */
  indexNodeReplica?: number;
  /**
   * @remarks
   * The number of CUs for mix coordinator nodes.
   * 
   * @example
   * 4
   */
  mixCoodinatorNodeCuNum?: number;
  /**
   * @remarks
   * The number of replicas for mix coordinator nodes.
   * 
   * @example
   * 2
   */
  mixCoodinatorNodeReplica?: number;
  /**
   * @remarks
   * The number of CUs for proxy nodes.
   * 
   * @example
   * 4
   */
  proxyNodeCuNum?: number;
  /**
   * @remarks
   * The number of replicas for proxy nodes.
   * 
   * @example
   * 2
   */
  proxyNodeReplica?: number;
  /**
   * @remarks
   * The number of CUs for query nodes.
   * 
   * @example
   * 4
   */
  queryNodeCuNum?: number;
  /**
   * @remarks
   * The number of replicas for query nodes.
   * 
   * @example
   * 2
   */
  queryNodeReplica?: number;
  static names(): { [key: string]: string } {
    return {
      dataNodeCuNum: 'DataNodeCuNum',
      dataNodeReplica: 'DataNodeReplica',
      indexNodeCuNum: 'IndexNodeCuNum',
      indexNodeReplica: 'IndexNodeReplica',
      mixCoodinatorNodeCuNum: 'MixCoodinatorNodeCuNum',
      mixCoodinatorNodeReplica: 'MixCoodinatorNodeReplica',
      proxyNodeCuNum: 'ProxyNodeCuNum',
      proxyNodeReplica: 'ProxyNodeReplica',
      queryNodeCuNum: 'QueryNodeCuNum',
      queryNodeReplica: 'QueryNodeReplica',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataNodeCuNum: 'number',
      dataNodeReplica: 'number',
      indexNodeCuNum: 'number',
      indexNodeReplica: 'number',
      mixCoodinatorNodeCuNum: 'number',
      mixCoodinatorNodeReplica: 'number',
      proxyNodeCuNum: 'number',
      proxyNodeReplica: 'number',
      queryNodeCuNum: 'number',
      queryNodeReplica: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInstanceDetailResponseBodyDataTags extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * key1
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * value1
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

export class GetInstanceDetailResponseBodyDataVSwitches extends $dara.Model {
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * @example
   * vsw-123xxx
   */
  vswId?: string;
  /**
   * @remarks
   * The zone ID of the vSwitch.
   * 
   * @example
   * cn-beijing-g
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      vswId: 'VswId',
      zoneId: 'ZoneId',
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

export class GetInstanceDetailResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ACL ID for public network access control.
   * 
   * @example
   * acl-123xxx
   */
  aclId?: string;
  /**
   * @remarks
   * The start time, which is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1716863508000
   */
  beginTime?: number;
  /**
   * @remarks
   * The bucket name.
   * 
   * @example
   * milvus-test
   */
  bucketName?: string;
  /**
   * @remarks
   * The bucket path.
   * 
   * @example
   * https://oss.console.aliyun.com/bucket/oss-cn-beijing/xxxx/object?spm=a2cug.25127996.0.0.577990370Ebsqt&path=milvus-c-123xxxx
   */
  bucketPath?: string;
  /**
   * @remarks
   * The instance details.
   */
  clusterInfo?: GetInstanceDetailResponseBodyDataClusterInfo;
  /**
   * @remarks
   * The instance name.
   * 
   * @example
   * aliyun-test
   */
  clusterName?: string;
  /**
   * @remarks
   * Indicates whether high availability is enabled.
   * 
   * @example
   * true
   */
  enableHa?: boolean;
  /**
   * @remarks
   * The encryption information of the instance.
   * 
   * @example
   * true
   */
  encrypted?: string;
  /**
   * @remarks
   * The expiration time, which is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1721664000000
   */
  expireTime?: number;
  /**
   * @remarks
   * The high-availability configuration information of the instance.
   */
  highAvailability?: GetInstanceDetailResponseBodyDataHighAvailability;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * c-123xxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The instance status. Valid values:
   * - creating: The instance is being created.
   * - running: The instance is running.
   * - updating: The instance is being upgraded. This includes cluster specification upgrades and downgrades, configuration changes, and enabling or disabling public network access.
   * - disable: The instance is unavailable. The cluster has expired and must be renewed to be activated.
   * - deleting: The instance is being deleted.
   * - deleted: The instance is deleted.
   * 
   * @example
   * running
   */
  instanceStatus?: string;
  /**
   * @remarks
   * The KMS key ID.
   * 
   * @example
   * key-xxx
   */
  kmsKeyId?: string;
  /**
   * @remarks
   * The maintenance window of the instance.
   * 
   * @example
   * 00:00-02:00
   */
  maintainablePeriod?: string;
  /**
   * @remarks
   * The configuration information.
   */
  measureConfig?: GetInstanceDetailResponseBodyDataMeasureConfig;
  /**
   * @remarks
   * The zone deployment mode of the instance.
   * 
   * @example
   * Single
   */
  multiZoneMode?: string;
  /**
   * @remarks
   * The node type. Valid values:
   * * perf: Compute-optimized instance.
   * * cap: Storage-optimized.
   * 
   * @example
   * perf
   */
  nodeType?: string;
  /**
   * @remarks
   * Indicates whether public network access is enabled.
   * 
   * @example
   * true
   */
  openPublicNet?: boolean;
  /**
   * @remarks
   * The edition details. Valid values:
   * - trial: Starter Edition.
   * - standard: Standard Edition.
   * 
   * @example
   * standard
   */
  packageType?: string;
  /**
   * @remarks
   * The billing method. Valid values:
   * - 0: Pay-as-you-go.
   * - 1: Subscription.
   * 
   * @example
   * 1
   */
  payType?: number;
  /**
   * @remarks
   * The commodity code.
   * 
   * @example
   * milvus_milvuspre_public_cn
   */
  productCode?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * rg-123xxx
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The running time of the instance, in seconds.
   * 
   * @example
   * 1743679
   */
  runningTime?: number;
  /**
   * @remarks
   * The security group ID.
   * 
   * @example
   * sg-123xxx
   */
  sgId?: string;
  /**
   * @remarks
   * The tag information.
   */
  tags?: GetInstanceDetailResponseBodyDataTags[];
  /**
   * @remarks
   * The software stack version.
   * 
   * @example
   * 2.4.1-1.0-0.0.1
   */
  templateVersion?: string;
  /**
   * @remarks
   * The custom user configuration.
   * 
   * @example
   * dataCoord:\n  segment:\n    maxSize: 1024
   */
  userConfig?: string;
  /**
   * @remarks
   * The list of vSwitches associated with the instance.
   */
  vSwitches?: GetInstanceDetailResponseBodyDataVSwitches[];
  /**
   * @remarks
   * The Milvus version.
   * 
   * @example
   * 2.4
   */
  version?: string;
  /**
   * @remarks
   * The VPC ID.
   * 
   * @example
   * vpc-123xxx
   */
  vpcId?: string;
  /**
   * @remarks
   * The vSwitch ID.
   * 
   * @example
   * vsw-123xxx
   */
  vswId?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-beijing-g
   */
  zoneId?: string;
  /**
   * @remarks
   * The time zone used for the instance maintenance time window.
   * 
   * @example
   * Asia/Shanghai
   */
  maintainablePeriodTimeZone?: string;
  /**
   * @remarks
   * The Alibaba Cloud account ID of the resource owner.
   * 
   * @example
   * 1234567890123456
   */
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      aclId: 'AclId',
      beginTime: 'BeginTime',
      bucketName: 'BucketName',
      bucketPath: 'BucketPath',
      clusterInfo: 'ClusterInfo',
      clusterName: 'ClusterName',
      enableHa: 'EnableHa',
      encrypted: 'Encrypted',
      expireTime: 'ExpireTime',
      highAvailability: 'HighAvailability',
      instanceId: 'InstanceId',
      instanceStatus: 'InstanceStatus',
      kmsKeyId: 'KmsKeyId',
      maintainablePeriod: 'MaintainablePeriod',
      measureConfig: 'MeasureConfig',
      multiZoneMode: 'MultiZoneMode',
      nodeType: 'NodeType',
      openPublicNet: 'OpenPublicNet',
      packageType: 'PackageType',
      payType: 'PayType',
      productCode: 'ProductCode',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      runningTime: 'RunningTime',
      sgId: 'SgId',
      tags: 'Tags',
      templateVersion: 'TemplateVersion',
      userConfig: 'UserConfig',
      vSwitches: 'VSwitches',
      version: 'Version',
      vpcId: 'VpcId',
      vswId: 'VswId',
      zoneId: 'ZoneId',
      maintainablePeriodTimeZone: 'maintainablePeriodTimeZone',
      resourceOwnerId: 'resourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aclId: 'string',
      beginTime: 'number',
      bucketName: 'string',
      bucketPath: 'string',
      clusterInfo: GetInstanceDetailResponseBodyDataClusterInfo,
      clusterName: 'string',
      enableHa: 'boolean',
      encrypted: 'string',
      expireTime: 'number',
      highAvailability: GetInstanceDetailResponseBodyDataHighAvailability,
      instanceId: 'string',
      instanceStatus: 'string',
      kmsKeyId: 'string',
      maintainablePeriod: 'string',
      measureConfig: GetInstanceDetailResponseBodyDataMeasureConfig,
      multiZoneMode: 'string',
      nodeType: 'string',
      openPublicNet: 'boolean',
      packageType: 'string',
      payType: 'number',
      productCode: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      runningTime: 'number',
      sgId: 'string',
      tags: { 'type': 'array', 'itemType': GetInstanceDetailResponseBodyDataTags },
      templateVersion: 'string',
      userConfig: 'string',
      vSwitches: { 'type': 'array', 'itemType': GetInstanceDetailResponseBodyDataVSwitches },
      version: 'string',
      vpcId: 'string',
      vswId: 'string',
      zoneId: 'string',
      maintainablePeriodTimeZone: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    if(this.clusterInfo && typeof (this.clusterInfo as any).validate === 'function') {
      (this.clusterInfo as any).validate();
    }
    if(this.highAvailability && typeof (this.highAvailability as any).validate === 'function') {
      (this.highAvailability as any).validate();
    }
    if(this.measureConfig && typeof (this.measureConfig as any).validate === 'function') {
      (this.measureConfig as any).validate();
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    if(Array.isArray(this.vSwitches)) {
      $dara.Model.validateArray(this.vSwitches);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInstanceDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The access denial details.
   * 
   * @example
   * {     "PolicyType": "AccountLevelIdentityBasedPolicy",     "AuthPrincipalOwnerId": "xxxx",     "EncodedDiagnosticMessage": "xxxx",     "AuthPrincipalType": "SubUser",     "AuthPrincipalDisplayName": "xxxx",     "NoPermissionType": "ImplicitDeny",     "AuthAction": "milvus:xxxx" }
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * The response data.
   */
  data?: GetInstanceDetailResponseBodyData;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * Instance.NotFound
   */
  errCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Failed to find instance c-123xxx
   */
  errMessage?: string;
  /**
   * @remarks
   * The HTTP status code.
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
   * ABCD-1234-5678-EFGH
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      data: 'Data',
      errCode: 'ErrCode',
      errMessage: 'ErrMessage',
      httpStatusCode: 'HttpStatusCode',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      data: GetInstanceDetailResponseBodyData,
      errCode: 'string',
      errMessage: 'string',
      httpStatusCode: 'number',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

