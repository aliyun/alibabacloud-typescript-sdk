// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeRecommendInstanceTypeRequest extends $dara.Model {
  /**
   * @remarks
   * The number of vCPUs for the ECS instance.
   * 
   * > If you specify both the Cores and Memory parameters, the system matches all instance types that meet the specified vCPU count and memory size.
   * 
   * @example
   * 2
   */
  cores?: number;
  /**
   * @remarks
   * The billing method of the ECS instance. For details, see [Billing overview](https://help.aliyun.com/document_detail/25398.html). Valid values:
   * 
   * - PrePaid: Subscription.
   * - PostPaid: Pay-as-you-go.
   * 
   * Default value: PostPaid.
   * 
   * @example
   * PostPaid
   */
  instanceChargeType?: string;
  /**
   * @remarks
   * The level of the instance family. Valid values:
   * 
   * - EntryLevel: Entry-level.
   * - EnterpriseLevel: Enterprise-level.
   * - CreditEntryLevel: Credit entry-level. For details, see [Burstable instances](https://help.aliyun.com/document_detail/59977.html).
   * 
   * @example
   * EnterpriseLevel
   */
  instanceFamilyLevel?: string;
  /**
   * @remarks
   * The specified instance type. For details, see [Instance families](https://help.aliyun.com/document_detail/25378.html). You can also invoke the [DescribeInstanceTypes](https://help.aliyun.com/document_detail/25620.html) operation to obtain the latest instance type list.
   * 
   * > If you specify InstanceType, you cannot specify Cores or Memory.
   * 
   * @example
   * ecs.hfg6.large
   */
  instanceType?: string;
  /**
   * @remarks
   * Settings for the alternative instance family set. Alternative instance types are selected from the instance families specified by this parameter. You can specify up to 10 instance families.
   * 
   * @example
   * ["ecs.hfg6"]
   */
  instanceTypeFamily?: string[];
  /**
   * @remarks
   * Specifies whether the instance is I/O optimized. If the instance type only supports non-I/O optimized instances, you cannot set the IoOptimized parameter. Valid values:
   * 
   * - optimized: I/O optimized.
   * - none: Non-I/O optimized.
   * 
   * Default value: optimized.
   * 
   * If you specify a retired instance type, the default value is none.
   * 
   * @example
   * optimized
   */
  ioOptimized?: string;
  /**
   * @remarks
   * The maximum acceptable hourly price for a pay-as-you-go or spot instance.
   * 
   * > When you set the maximum unit price for a spot instance, SpotStrategy must be set to SpotWithPriceLimit.
   * 
   * @example
   * 10.0
   */
  maxPrice?: number;
  /**
   * @remarks
   * The memory size of the ECS instance. Unit: GiB.
   * 
   * > If you specify both the Cores and Memory parameters, the system matches all instance types that meet the specified vCPU count and memory size.
   * 
   * @example
   * 8.0
   */
  memory?: number;
  /**
   * @remarks
   * The network type of the ECS instance. Valid values:
   * 
   * - vpc: Virtual Private Cloud (VPC).
   * - classic: Classic network. The classic network feature has been discontinued. For more information, see [Discontinuation announcement](https://help.aliyun.com/document_detail/2833134.html).
   * 
   * Default value: vpc.
   * 
   * This parameter is required.
   * 
   * @example
   * vpc
   */
  networkType?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The priority recommendation strategy. Valid values:
   * 
   * - InventoryFirst: Inventory first.
   * - PriceFirst: Price first. Instance types are sorted by hourly vCPU unit price in ascending order.
   * - NewProductFirst: Newest product first.
   * 
   * Default value: InventoryFirst.
   * 
   * @example
   * PriceFirst
   */
  priorityStrategy?: string;
  /**
   * @remarks
   * The region ID. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/25609.html) operation to view the latest Alibaba Cloud region list.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The scenario in which to recommend instance types. Valid values:
   * 
   * - UPGRADE: Upgrade or downgrade the instance type.
   * - CREATE: Create an instance.
   * 
   * Default value: CREATE.
   * 
   * @example
   * CREATE
   */
  scene?: string;
  /**
   * @remarks
   * The bidding policy for the spot instance. Valid values:
   * 
   * - NoSpot: Regular pay-as-you-go instance.
   * - SpotWithPriceLimit: Spot instance with a maximum price limit.
   * - SpotAsPriceGo: The system automatically places a bid, up to the maximum pay-as-you-go price.
   * 
   * > When you use SpotStrategy, InstanceChargeType must be set to PostPaid.
   * 
   * Default value: NoSpot.
   * 
   * @example
   * NoSpot
   */
  spotStrategy?: string;
  /**
   * @remarks
   * The category of the system disk. Valid values:
   * 
   * - cloud_efficiency: Ultra disk.
   * - cloud_ssd: Standard SSD.
   * - cloud_essd: Enterprise SSD.
   * - cloud: Basic disk.
   * 
   * Default value for non-I/O optimized instances: cloud.
   * 
   * Default value for I/O optimized instances: cloud_efficiency.
   * 
   * @example
   * cloud_ssd
   */
  systemDiskCategory?: string;
  /**
   * @remarks
   * The zone ID. You can call the [DescribeZones](https://help.aliyun.com/document_detail/25610.html) operation to view the latest Alibaba Cloud zone list.
   * 
   * Set ZoneMatchMode to Include (the default value) to prioritize instance types in the specified zone and list instance types in other zones within the same region.
   * 
   * @example
   * cn-hangzhou-f
   */
  zoneId?: string;
  /**
   * @remarks
   * Specifies whether to recommend only instance types in the zone specified by ZoneId. Valid values:
   * 
   * - Strict: Recommends only instance types in the zone specified by ZoneId.
   * 
   * - Include: Recommends instance types in other zones within the same region.
   * 
   * When ZoneId is specified, the default value is Strict, which indicates that only instance types in the specified zone are recommended.
   * 
   * @example
   * Strict
   */
  zoneMatchMode?: string;
  static names(): { [key: string]: string } {
    return {
      cores: 'Cores',
      instanceChargeType: 'InstanceChargeType',
      instanceFamilyLevel: 'InstanceFamilyLevel',
      instanceType: 'InstanceType',
      instanceTypeFamily: 'InstanceTypeFamily',
      ioOptimized: 'IoOptimized',
      maxPrice: 'MaxPrice',
      memory: 'Memory',
      networkType: 'NetworkType',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      priorityStrategy: 'PriorityStrategy',
      regionId: 'RegionId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      scene: 'Scene',
      spotStrategy: 'SpotStrategy',
      systemDiskCategory: 'SystemDiskCategory',
      zoneId: 'ZoneId',
      zoneMatchMode: 'ZoneMatchMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cores: 'number',
      instanceChargeType: 'string',
      instanceFamilyLevel: 'string',
      instanceType: 'string',
      instanceTypeFamily: { 'type': 'array', 'itemType': 'string' },
      ioOptimized: 'string',
      maxPrice: 'number',
      memory: 'number',
      networkType: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      priorityStrategy: 'string',
      regionId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      scene: 'string',
      spotStrategy: 'string',
      systemDiskCategory: 'string',
      zoneId: 'string',
      zoneMatchMode: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.instanceTypeFamily)) {
      $dara.Model.validateArray(this.instanceTypeFamily);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

