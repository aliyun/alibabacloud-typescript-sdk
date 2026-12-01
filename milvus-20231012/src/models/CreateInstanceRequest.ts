// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateInstanceRequestBackupRestoreInfo extends $dara.Model {
  /**
   * @remarks
   * The backup ID.
   * 
   * @example
   * bt-xxxxx
   */
  backupId?: string;
  /**
   * @remarks
   * The backup name.
   * 
   * @example
   * Backup 1
   */
  backupName?: string;
  /**
   * @remarks
   * The source cluster ID.
   * 
   * @example
   * c-xxxxxxx
   */
  sourceClusterId?: string;
  static names(): { [key: string]: string } {
    return {
      backupId: 'backupId',
      backupName: 'backupName',
      sourceClusterId: 'sourceClusterId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      backupId: 'string',
      backupName: 'string',
      sourceClusterId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateInstanceRequestComponentsDataDisk extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable the QueryNode data cloud disk.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The performance level (PL) of the ESSD. Valid values: PL0, PL1, PL2, and PL3. If StorageClass is not specified, this field is parsed.
   * 
   * @example
   * PL1
   */
  performanceLevel?: string;
  /**
   * @remarks
   * The size of the data cloud disk. Unit: GiB.
   * 
   * @example
   * 100
   */
  size?: number;
  /**
   * @remarks
   * The storage class of the data cloud disk. Valid values: alicloud-disk-essd-pl0, alicloud-disk-essd-pl1, alicloud-disk-essd-pl2, and alicloud-disk-essd-pl3.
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

export class CreateInstanceRequestComponents extends $dara.Model {
  /**
   * @remarks
   * The number of CUs.
   * 
   * This parameter is required.
   * 
   * @example
   * 8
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
   * The QueryNode data cloud disk configuration. This parameter is supported only when type is set to query.
   */
  dataDisk?: CreateInstanceRequestComponentsDataDisk;
  /**
   * @remarks
   * The QueryNode configuration. Set to Large for storage-optimized configurations and Normal for other configurations.
   * 
   * @example
   * Normal
   */
  diskSizeType?: string;
  /**
   * @remarks
   * The number of replicas.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  replica?: number;
  /**
   * @remarks
   * The component type.
   * 
   * This parameter is required.
   * 
   * @example
   * standalone
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      cuNum: 'cuNum',
      cuType: 'cuType',
      dataDisk: 'dataDisk',
      diskSizeType: 'diskSizeType',
      replica: 'replica',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cuNum: 'number',
      cuType: 'string',
      dataDisk: CreateInstanceRequestComponentsDataDisk,
      diskSizeType: 'string',
      replica: 'number',
      type: 'string',
    };
  }

  validate() {
    if(this.dataDisk && typeof (this.dataDisk as any).validate === 'function') {
      (this.dataDisk as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateInstanceRequestTags extends $dara.Model {
  /**
   * @remarks
   * The key of the resource tag.
   * 
   * @example
   * key
   */
  key?: string;
  /**
   * @remarks
   * The value of the resource tag.
   * 
   * @example
   * value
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

export class CreateInstanceRequestVSwitchIds extends $dara.Model {
  /**
   * @remarks
   * The ID of the vSwitch in the zone.
   * 
   * @example
   * vsw-xxx
   */
  vswId?: string;
  /**
   * @remarks
   * The zone.
   * 
   * @example
   * cn-shanghai-a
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

export class CreateInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to only validate the creation request. If you set this parameter to true, only the creation parameters and purchasing conditions are validated. If the validation succeeds, the system returns HTTP 200 and success is set to true. No instance or order is created, and the ClientToken is not consumed. If you set this parameter to false or do not specify this parameter, the instance is created normally.
   * 
   * @example
   * true
   */
  dryRun?: boolean;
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
   * Specifies whether to enable the AI function.
   */
  aiFunction?: boolean;
  /**
   * @remarks
   * Specifies whether to enable automatic backup.
   * 
   * @example
   * true
   */
  autoBackup?: boolean;
  /**
   * @remarks
   * Specifies whether to enable automatic payment. Default value: true. Valid values:
   * - true: Automatic payment.
   * - false: Only generates an order without payment.
   * 
   * @example
   * true
   */
  autoPay?: boolean;
  /**
   * @remarks
   * Specifies whether to enable auto-renewal. This parameter takes effect only when the billing method of the instance is set to Subscription.
   * 
   * @example
   * true
   */
  autoRenew?: boolean;
  /**
   * @remarks
   * The backup and restoration information.
   */
  backupRestoreInfo?: CreateInstanceRequestBackupRestoreInfo;
  /**
   * @remarks
   * The component information.
   * 
   * @example
   * [{"type":"standalone_pro","replica":1,"cuNum":8,"cuType":"general"}]
   */
  components?: CreateInstanceRequestComponents[];
  /**
   * @remarks
   * The configuration item.
   * 
   * @example
   * rootCoord:
   *     maxDatabaseNum: 64 # Maximum number of database
   *     maxPartitionNum: 4096
   */
  configuration?: string;
  /**
   * @remarks
   * The database password.
   * 
   * @example
   * test12
   */
  dbAdminPassword?: string;
  /**
   * @remarks
   * The Milvus version.
   * 
   * This parameter is required.
   * 
   * @example
   * 2.4
   */
  dbVersion?: string;
  /**
   * @remarks
   * Specifies whether to enable OSS encryption.
   * 
   * @example
   * false
   */
  encrypted?: boolean;
  /**
   * @remarks
   * Specifies whether to enable high availability.
   * 
   * @example
   * true
   */
  ha?: boolean;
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
   * Specifies whether to enable multi-zone storage.
   */
  isMultiAzStorage?: boolean;
  /**
   * @remarks
   * The ID of the KMS key used for encryption.
   * 
   * @example
   * key-xxx
   */
  kmsKeyId?: string;
  /**
   * @remarks
   * The number of loaded replicas.
   * 
   * @example
   * 2
   */
  loadReplicas?: number;
  /**
   * @remarks
   * The zone configuration.
   * 
   * @example
   * Single
   */
  multiZoneMode?: string;
  /**
   * @remarks
   * The QueryNode type.
   * 
   * @example
   * perf
   */
  nodeType?: string;
  /**
   * @remarks
   * The subscription duration.
   * 
   * @example
   * 1
   */
  paymentDuration?: number;
  /**
   * @remarks
   * The billing unit.
   * 
   * @example
   * month
   */
  paymentDurationUnit?: string;
  /**
   * @remarks
   * The billing method.
   * 
   * This parameter is required.
   * 
   * @example
   * PayAsYouGo
   */
  paymentType?: string;
  /**
   * @remarks
   * The coupon code.
   * 
   * @example
   * 22120151****
   */
  promotionNo?: string;
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * rg-xxx
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The instance tags.
   */
  tags?: CreateInstanceRequestTags[];
  /**
   * @remarks
   * The vSwitches.
   * 
   * @example
   * ["vsw-123xxx"]
   */
  vSwitchIds?: CreateInstanceRequestVSwitchIds[];
  /**
   * @remarks
   * The VPC ID.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc-123xxx
   */
  vpcId?: string;
  /**
   * @remarks
   * The primary zone.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing-g
   */
  zoneId?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. The client generates the token and ensures that it is unique across different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * 7f3a2c18-6c47-4eb7-a6bb-8432a394a620
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      dryRun: 'DryRun',
      regionId: 'RegionId',
      aiFunction: 'aiFunction',
      autoBackup: 'autoBackup',
      autoPay: 'autoPay',
      autoRenew: 'autoRenew',
      backupRestoreInfo: 'backupRestoreInfo',
      components: 'components',
      configuration: 'configuration',
      dbAdminPassword: 'dbAdminPassword',
      dbVersion: 'dbVersion',
      encrypted: 'encrypted',
      ha: 'ha',
      instanceName: 'instanceName',
      isMultiAzStorage: 'isMultiAzStorage',
      kmsKeyId: 'kmsKeyId',
      loadReplicas: 'loadReplicas',
      multiZoneMode: 'multiZoneMode',
      nodeType: 'nodeType',
      paymentDuration: 'paymentDuration',
      paymentDurationUnit: 'paymentDurationUnit',
      paymentType: 'paymentType',
      promotionNo: 'promotionNo',
      resourceGroupId: 'resourceGroupId',
      tags: 'tags',
      vSwitchIds: 'vSwitchIds',
      vpcId: 'vpcId',
      zoneId: 'zoneId',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dryRun: 'boolean',
      regionId: 'string',
      aiFunction: 'boolean',
      autoBackup: 'boolean',
      autoPay: 'boolean',
      autoRenew: 'boolean',
      backupRestoreInfo: CreateInstanceRequestBackupRestoreInfo,
      components: { 'type': 'array', 'itemType': CreateInstanceRequestComponents },
      configuration: 'string',
      dbAdminPassword: 'string',
      dbVersion: 'string',
      encrypted: 'boolean',
      ha: 'boolean',
      instanceName: 'string',
      isMultiAzStorage: 'boolean',
      kmsKeyId: 'string',
      loadReplicas: 'number',
      multiZoneMode: 'string',
      nodeType: 'string',
      paymentDuration: 'number',
      paymentDurationUnit: 'string',
      paymentType: 'string',
      promotionNo: 'string',
      resourceGroupId: 'string',
      tags: { 'type': 'array', 'itemType': CreateInstanceRequestTags },
      vSwitchIds: { 'type': 'array', 'itemType': CreateInstanceRequestVSwitchIds },
      vpcId: 'string',
      zoneId: 'string',
      clientToken: 'string',
    };
  }

  validate() {
    if(this.backupRestoreInfo && typeof (this.backupRestoreInfo as any).validate === 'function') {
      (this.backupRestoreInfo as any).validate();
    }
    if(Array.isArray(this.components)) {
      $dara.Model.validateArray(this.components);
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

