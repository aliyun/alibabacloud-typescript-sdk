// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeResourcesModificationRequest extends $dara.Model {
  /**
   * @remarks
   * The list of conditions.
   */
  conditions?: string[];
  /**
   * @remarks
   * The number of vCPUs of the target instance type. For valid values, see [Instance families](https://help.aliyun.com/document_detail/25378.html).
   * 
   * This parameter is valid only when the DestinationResource parameter is set to InstanceType.
   * 
   * @example
   * 2
   */
  cores?: number;
  /**
   * @remarks
   * The type of the resource to be changed. Valid values: 
   *          
   * - InstanceType: instance type.
   * - SystemDisk: system disk type.
   * 
   *   If this parameter is set to SystemDisk, you must also specify the InstanceType parameter. This indicates the cloud disk types required by the destination instance type.
   * 
   * This parameter is required.
   * 
   * @example
   * InstanceType
   */
  destinationResource?: string;
  /**
   * @remarks
   * The target instance type. For more information, see [Instance families](https://help.aliyun.com/document_detail/25378.html). You can also call the [DescribeInstanceTypes](https://help.aliyun.com/document_detail/25620.html) operation to query the latest instance types.
   * 
   * If the DestinationResource parameter is set to SystemDisk, you must also specify the InstanceType parameter. This specifies the disk category required by the target instance type.
   * 
   * @example
   * ecs.g7.large
   */
  instanceType?: string;
  /**
   * @remarks
   * The memory size of the target instance type, in GiB. For valid values, see [Instance families](https://help.aliyun.com/document_detail/25378.html).
   * 
   * This parameter is valid only when DestinationResource is set to InstanceType.
   * 
   * @example
   * 8.0
   */
  memory?: number;
  /**
   * @remarks
   * Specifies whether to allow the instance type to be upgraded across zones. Valid values: 
   *         
   * - true: Supported.
   * - false: Not supported.
   * 
   * Default value: false.
   * 
   * When the parameter MigrateAcrossZone is set to true, take note of the following items after you upgrade the Elastic Compute Service server based on the returned information: 
   *             
   * - VPC-connected instances: For [retired instance types](https://help.aliyun.com/document_detail/55263.html), when an Upgrade/Downgrade is performed to change a non-I/O optimized instance to an I/O optimized instance, the cloud disk device names and software authorization codes of the Elastic Compute Service server change. For Linux instances, basic disks (cloud) are identified as xvda or xvdb, and ultra disks (cloud_efficiency) and standard SSDs (cloud_ssd) are identified as vda or vdb.
   * 
   * @example
   * true
   */
  migrateAcrossZone?: boolean;
  /**
   * @remarks
   * The operation type for changing the resource configuration.
   * 
   * - Valid values for subscription resources: 
   * 
   *     - Upgrade: upgrades the resource.
   *     - Downgrade: downgrades the resource.
   *     - RenewDowngrade: decrease the quota upon renewal.
   *     - RenewModify: Upgrade/Downgrade upon renewal for an expired instance.
   * 
   * - Valid value for pay-as-you-go resources: Upgrade.
   * 
   * Default value: Upgrade.
   * 
   * @example
   * Upgrade
   */
  operationType?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The region ID of the instance to be changed. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/25609.html) operation to query the most recent region list.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The instance ID of the instance whose instance type or system disk type you want to change.
   * 
   * This parameter is required.
   * 
   * @example
   * i-bp67acfmxazb4p****
   */
  resourceId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The ID of the destination zone.
   * 
   * Specify this parameter when you need to change the instance type across zones.
   * 
   * @example
   * cn-hangzhou-e
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      conditions: 'Conditions',
      cores: 'Cores',
      destinationResource: 'DestinationResource',
      instanceType: 'InstanceType',
      memory: 'Memory',
      migrateAcrossZone: 'MigrateAcrossZone',
      operationType: 'OperationType',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      resourceId: 'ResourceId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conditions: { 'type': 'array', 'itemType': 'string' },
      cores: 'number',
      destinationResource: 'string',
      instanceType: 'string',
      memory: 'number',
      migrateAcrossZone: 'boolean',
      operationType: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      regionId: 'string',
      resourceId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      zoneId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.conditions)) {
      $dara.Model.validateArray(this.conditions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

