// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InstanceDetailComponentsDataDisk extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the data cloud disk of the query node is enabled.
   */
  enabled?: boolean;
  /**
   * @remarks
   * The performance level of the ESSD.
   * 
   * @example
   * PL1
   */
  performanceLevel?: string;
  /**
   * @remarks
   * The capacity of the data cloud disk, in GiB.
   * 
   * @example
   * 100
   */
  size?: number;
  /**
   * @remarks
   * The storage class of the data cloud disk.
   * 
   * @example
   * alicloud-disk-essd-pl1
   */
  storageClass?: string;
  static names(): { [key: string]: string } {
    return {
      enabled: 'enabled',
      performanceLevel: 'performanceLevel',
      size: 'size',
      storageClass: 'storageClass',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      performanceLevel: 'string',
      size: 'number',
      storageClass: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class InstanceDetailComponentsPodsList extends $dara.Model {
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
   * The pod name.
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

export class InstanceDetailComponents extends $dara.Model {
  /**
   * @remarks
   * The number of CUs.
   * 
   * @example
   * 4
   */
  cuNum?: number;
  /**
   * @remarks
   * The CU type.
   * 
   * @example
   * general
   */
  cuType?: string;
  /**
   * @remarks
   * The data cloud disk configuration of the query node.
   */
  dataDisk?: InstanceDetailComponentsDataDisk;
  /**
   * @remarks
   * The disk size type of the query node. The value is Large for storage-optimized configurations and Normal for other configurations.
   * 
   * @example
   * Normal
   */
  diskSizeType?: string;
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
   * The list of pods for the component.
   */
  podsList?: InstanceDetailComponentsPodsList[];
  /**
   * @remarks
   * The number of replicas.
   * 
   * @example
   * 1
   */
  replica?: number;
  /**
   * @remarks
   * The component type.
   * 
   * @example
   * data
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      cuNum: 'cuNum',
      cuType: 'cuType',
      dataDisk: 'dataDisk',
      diskSizeType: 'diskSizeType',
      payType: 'payType',
      podsList: 'podsList',
      replica: 'replica',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cuNum: 'number',
      cuType: 'string',
      dataDisk: InstanceDetailComponentsDataDisk,
      diskSizeType: 'string',
      payType: 'string',
      podsList: { 'type': 'array', 'itemType': InstanceDetailComponentsPodsList },
      replica: 'number',
      type: 'string',
    };
  }

  validate() {
    if(this.dataDisk && typeof (this.dataDisk as any).validate === 'function') {
      (this.dataDisk as any).validate();
    }
    if(Array.isArray(this.podsList)) {
      $dara.Model.validateArray(this.podsList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class InstanceDetailTags extends $dara.Model {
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
      key: 'key',
      value: 'value',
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

export class InstanceDetailVSwitchIds extends $dara.Model {
  /**
   * @remarks
   * The vSwitch IDs.
   * 
   * @example
   * vsw-xxx
   */
  vswId?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * @example
   * cn-hangzhou-i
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

export class InstanceDetail extends $dara.Model {
  /**
   * @remarks
   * The automatic backup.
   * 
   * @example
   * true
   */
  autoBackup?: boolean;
  /**
   * @remarks
   * The component information.
   */
  components?: InstanceDetailComponents[];
  /**
   * @remarks
   * The configuration.
   * 
   * @example
   * rootCoord:
   *     maxDatabaseNum: 64 # Maximum number of database
   *     maxPartitionNum: 4096
   */
  configuration?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2025-04-27T02:04:25Z
   */
  createTime?: string;
  /**
   * @remarks
   * The instance version.
   * 
   * @example
   * 2.5
   */
  dbVersion?: string;
  /**
   * @remarks
   * Specifies whether data encryption is enabled.
   * 
   * @example
   * false
   */
  encrypted?: boolean;
  /**
   * @remarks
   * The expiration time.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2025-04-27T02:04:25Z
   */
  expireTime?: string;
  /**
   * @remarks
   * Specifies whether high availability is enabled.
   * 
   * @example
   * true
   */
  ha?: boolean;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * c-xxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The instance name.
   * 
   * @example
   * milvus-test
   */
  instanceName?: string;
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
   * The multi-zone mode.
   * 
   * @example
   * Single
   */
  multiZoneMode?: string;
  /**
   * @remarks
   * The order ID.
   * 
   * @example
   * 4751
   */
  orderId?: string;
  /**
   * @remarks
   * The billing method. Valid values:
   * - PayAsYouGo: pay-as-you-go billing method
   * - Subscription: subscription
   * 
   * @example
   * PayAsYouGo
   */
  paymentType?: string;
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
   * rg-aek3dcgyq7pnqwa
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The running time.
   * 
   * @example
   * 1
   */
  runningTime?: number;
  /**
   * @remarks
   * The security group IDs.
   */
  securityGroupIds?: string[];
  /**
   * @remarks
   * The instance status. Valid values:
   * - creating: The instance is being created.
   * - running: The instance is running.
   * - updating: The instance is being updated, such as cluster scaling, configuration changes, and enabling or disabling public network access.
   * - disable: The instance is unavailable. The cluster has expired and must be renewed to be activated.
   * - deleting: The instance is being deleted.
   * - deleted: The instance is deleted.
   * 
   * @example
   * running
   */
  status?: string;
  /**
   * @remarks
   * The tags.
   */
  tags?: InstanceDetailTags[];
  /**
   * @remarks
   * The vSwitch IDs.
   */
  vSwitchIds?: InstanceDetailVSwitchIds[];
  /**
   * @remarks
   * The VPC ID.
   * 
   * @example
   * vpc-xxx
   */
  vpcId?: string;
  /**
   * @remarks
   * The ID of the zone where the instance is located.
   * 
   * @example
   * cn-hangzhou-i
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      autoBackup: 'autoBackup',
      components: 'components',
      configuration: 'configuration',
      createTime: 'createTime',
      dbVersion: 'dbVersion',
      encrypted: 'encrypted',
      expireTime: 'expireTime',
      ha: 'ha',
      instanceId: 'instanceId',
      instanceName: 'instanceName',
      kmsKeyId: 'kmsKeyId',
      multiZoneMode: 'multiZoneMode',
      orderId: 'orderId',
      paymentType: 'paymentType',
      regionId: 'regionId',
      resourceGroupId: 'resourceGroupId',
      runningTime: 'runningTime',
      securityGroupIds: 'securityGroupIds',
      status: 'status',
      tags: 'tags',
      vSwitchIds: 'vSwitchIds',
      vpcId: 'vpcId',
      zoneId: 'zoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoBackup: 'boolean',
      components: { 'type': 'array', 'itemType': InstanceDetailComponents },
      configuration: 'string',
      createTime: 'string',
      dbVersion: 'string',
      encrypted: 'boolean',
      expireTime: 'string',
      ha: 'boolean',
      instanceId: 'string',
      instanceName: 'string',
      kmsKeyId: 'string',
      multiZoneMode: 'string',
      orderId: 'string',
      paymentType: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      runningTime: 'number',
      securityGroupIds: { 'type': 'array', 'itemType': 'string' },
      status: 'string',
      tags: { 'type': 'array', 'itemType': InstanceDetailTags },
      vSwitchIds: { 'type': 'array', 'itemType': InstanceDetailVSwitchIds },
      vpcId: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.components)) {
      $dara.Model.validateArray(this.components);
    }
    if(Array.isArray(this.securityGroupIds)) {
      $dara.Model.validateArray(this.securityGroupIds);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    if(Array.isArray(this.vSwitchIds)) {
      $dara.Model.validateArray(this.vSwitchIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

