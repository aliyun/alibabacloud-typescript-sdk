// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePriceRequestDataDisk extends $dara.Model {
  /**
   * @remarks
   * The category of data disk N. Valid values:
   * 
   * - cloud: basic disk.
   * - cloud_efficiency: ultra disk.
   * - cloud_ssd: standard SSD.
   * - ephemeral_ssd: local SSD.
   * - cloud_essd: enterprise SSD.
   * - cloud_auto: ESSD AutoPL disk.
   * <props="china">
   * - cloud_essd_entry: ESSD Entry disk.
   * 
   * 
   * Valid values of N: 1 to 16.
   * 
   * @example
   * cloud_ssd
   */
  category?: string;
  /**
   * @remarks
   * The performance level of data disk N when the disk is an ESSD. This parameter takes effect only when `DataDisk.N.Category` is set to `cloud_essd`. Valid values:
   * 
   * - PL0.
   * - PL1 (default).
   * - PL2.
   * - PL3.
   * 
   * Valid values of N: 1 to 16.
   * 
   * @example
   * PL1
   */
  performanceLevel?: string;
  /**
   * @remarks
   * The size of data disk N. Unit: GiB. Valid values:
   * 
   * - cloud: 5 to 2000.
   * - cloud_efficiency: 20 to 32768.
   * - cloud_ssd: 20 to 32768.
   * - cloud_auto: 1 to 32768.
   * <props="china">
   * - cloud_essd_entry: 10 to 32768.
   * 
   * - cloud_essd: The valid values vary based on the value of `DataDisk.N.PerformanceLevel`.	
   *     - PL0: 1 to 32768.
   *     - PL1: 20 to 32768.
   *     - PL2: 461 to 32768.
   *     - PL3: 1261 to 32768.
   * - ephemeral_ssd: 5 to 800.
   * 
   * Valid values of N: 1 to 16.
   * 
   * @example
   * 2000
   */
  size?: number;
  /**
   * @remarks
   * The provisioned read and write IOPS of the ESSD AutoPL disk. Valid values: 0 to min{50,000, 1000 × Capacity - Baseline performance}.
   * 
   * Baseline performance = min{1,800 + 50 × Capacity, 50,000}.
   * 
   * > This parameter is supported only when `DiskCategory` is set to `cloud_auto`. For more information, see [ESSD AutoPL disks](https://help.aliyun.com/document_detail/368372.html).
   * 
   * @example
   * 40000
   */
  provisionedIops?: number;
  /**
   * @remarks
   * The ID of the dedicated block storage cluster. If you want to use disk resources in a dedicated block storage cluster as data disks, set this parameter.
   * 
   * @example
   * dbsc-j5e1sf2vaf5he8m2****
   */
  storageClusterId?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      performanceLevel: 'PerformanceLevel',
      size: 'Size',
      provisionedIops: 'ProvisionedIops',
      storageClusterId: 'StorageClusterId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      performanceLevel: 'string',
      size: 'number',
      provisionedIops: 'number',
      storageClusterId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePriceRequestSchedulerOptions extends $dara.Model {
  /**
   * @remarks
   * This parameter takes effect only when the ResourceType parameter is set to instance.
   * 
   * The ID of the dedicated host. You can call the [DescribeDedicatedHosts](https://help.aliyun.com/document_detail/134242.html) operation to query the list of dedicated host IDs.
   * 
   * @example
   * dh-bp67acfmxazb4p****
   */
  dedicatedHostId?: string;
  /**
   * @remarks
   * The deployment set policy. Valid values:
   * - Availability: high availability policy.
   * - AvailabilityGroup: deployment set group high availability policy.
   * - LowLatency: low network latency policy.
   * - ProximityLooseDispersion: proximity loose dispersion policy.
   * 
   * > The API response includes the price details for `"Resource": "deploymentSet"` only when the policy is set to ProximityLooseDispersion. Other deployment set policies are free of charge, so the API response does not include the price information for `"Resource": "deploymentSet"`.
   * 
   * @example
   * ProximityLooseDispersion
   */
  deploymentSetStrategy?: string;
  static names(): { [key: string]: string } {
    return {
      dedicatedHostId: 'DedicatedHostId',
      deploymentSetStrategy: 'DeploymentSetStrategy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dedicatedHostId: 'string',
      deploymentSetStrategy: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePriceRequestSystemDisk extends $dara.Model {
  /**
   * @remarks
   * The category of the system disk. When you query the price of the system disk, you must specify the `ImageId` parameter. Valid values:
   * 
   * - cloud: basic disk.
   * - cloud_efficiency: ultra disk.
   * - cloud_ssd: standard SSD.
   * - ephemeral_ssd: local SSD.
   * - cloud_essd: enterprise SSD.
   * - cloud_auto: ESSD AutoPL disk.
   * <props="china">
   * - cloud_essd_entry: ESSD Entry disk.
   * 
   * 
   * Default values:
   * 
   * - When the InstanceType parameter is set to a retired instance type and the `IoOptimized` parameter is set to `none`, the default value is `cloud`.
   * - In other cases, the default value is `cloud_efficiency`.<props="china"> After January 30, 2026, for instance types that support only cloud_essd, the default value is changed from cloud_efficiency to cloud_essd PL0. For more information, see [Announcement](https://www.aliyun.com/notice/117844).
   * 
   * @example
   * cloud_ssd
   */
  category?: string;
  /**
   * @remarks
   * The performance level of the system disk when the system disk is an enterprise SSD. This parameter takes effect only when the `SystemDiskCategory` parameter is set to `cloud_essd`. Valid values:
   * 
   * - PL0.
   * - PL1 (default).
   * - PL2.
   * - PL3.
   * 
   * @example
   * PL1
   */
  performanceLevel?: string;
  /**
   * @remarks
   * The size of the system disk. Unit: GiB. Valid values:
   * 
   * - Basic disk: 20 to 500.
   * - Enterprise SSD:
   *   - PL0: 1 to 2048.
   *   - PL1: 20 to 2048.
   *   - PL2: 461 to 2048.
   *   - PL3: 1261 to 2048.
   * - ESSD AutoPL disk: 1 to 2048.
   * - Other disk categories: 20 to 2048.
   * 
   * Default value: the maximum value between 20 and the size of the image specified by the ImageId parameter.
   * 
   * @example
   * 80
   */
  size?: number;
  /**
   * @remarks
   * The ID of the dedicated block storage cluster. If you want to use a disk in a dedicated block storage cluster as the system disk, specify this parameter.
   * 
   * @example
   * dbsc-j5e1sf2vaf5he8m2****
   */
  storageClusterId?: string;
  static names(): { [key: string]: string } {
    return {
      category: 'Category',
      performanceLevel: 'PerformanceLevel',
      size: 'Size',
      storageClusterId: 'StorageClusterId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      category: 'string',
      performanceLevel: 'string',
      size: 'number',
      storageClusterId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePriceRequestRecurrenceRules extends $dara.Model {
  /**
   * @remarks
   * The end hour of the scheduled assurance. The value must be an exact hour.
   * 
   * @example
   * 10
   */
  endHour?: number;
  /**
   * @remarks
   * The policy type of the recurrence rule. Valid values:
   * - Daily: repeats daily.
   * - Weekly: repeats weekly.
   * - Monthly: repeats monthly.
   * 
   * > You must specify both `RecurrenceType` and `RecurrenceValue`.
   * 
   * @example
   * Daily
   */
  recurrenceType?: string;
  /**
   * @remarks
   * The execution value of the recurrence rule.
   * 
   * - If `RecurrenceType` is set to `Daily`, you can specify only one value. Valid values: 1 to 31. This value indicates the interval in days.
   * - If `RecurrenceType` is set to `Weekly`, you can specify multiple values separated by commas (,). The values 0, 1, 2, 3, 4, 5, and 6 represent Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, and Saturday. For example, `1,2` indicates Monday and Tuesday.
   * - If `RecurrenceType` is set to `Monthly`, the format is `A-B`. Valid values of A and B: 1 to 31. B must be greater than or equal to A. For example, `1-5` indicates the 1st to the 5th day of each month.
   * 
   * > You must specify both `RecurrenceType` and `RecurrenceValue`.
   * 
   * @example
   * 5
   */
  recurrenceValue?: string;
  /**
   * @remarks
   * The start hour of the effective period for the scheduled assurance. The value must be an exact hour.
   * 
   * > You must specify both StartHour and EndHour, and the difference between them must be at least 4 hours.
   * 
   * @example
   * 4
   */
  startHour?: number;
  static names(): { [key: string]: string } {
    return {
      endHour: 'EndHour',
      recurrenceType: 'RecurrenceType',
      recurrenceValue: 'RecurrenceValue',
      startHour: 'StartHour',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endHour: 'number',
      recurrenceType: 'string',
      recurrenceValue: 'string',
      startHour: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribePriceRequest extends $dara.Model {
  dataDisk?: DescribePriceRequestDataDisk[];
  schedulerOptions?: DescribePriceRequestSchedulerOptions;
  systemDisk?: DescribePriceRequestSystemDisk;
  /**
   * @remarks
   * The number of Elastic Compute Service (ECS) instances with specified configurations that you want to purchase in batch. Valid values: 1 to 1000.
   * 
   * Default value: 1.
   * 
   * @example
   * 1
   */
  amount?: number;
  /**
   * @remarks
   * The total number of elasticity assurances. Valid value: Unlimited. Currently, only the unlimited mode within the effective period of the service is supported.
   * 
   * Default value: Unlimited.
   * 
   * @example
   * Unlimited
   */
  assuranceTimes?: string;
  /**
   * @remarks
   * The capacity. Unit: GiB.
   * 
   * @example
   * 1024
   */
  capacity?: number;
  /**
   * @remarks
   * The dedicated host type. You can call the [DescribeDedicatedHostTypes](https://help.aliyun.com/document_detail/134240.html) operation to query the most recent dedicated host type list.
   * 
   * @example
   * ddh.c5
   */
  dedicatedHostType?: string;
  /**
   * @remarks
   * This parameter takes effect only when the ResourceType parameter is set to instance.
   * 
   * The image ID, which specifies the runtime environment to be loaded when the instance is started. You can call the [DescribeImages](https://help.aliyun.com/document_detail/25534.html) operation to query the available image resources. If you do not specify this parameter, the prices of Linux images are queried by default.
   * 
   * @example
   * centos_7_05_64_20G_alibase_20181212.vhd
   */
  imageId?: string;
  /**
   * @remarks
   * The total number of instances to be reserved within an instance type.
   * 
   * Valid values: 1 to 1000.
   * 
   * @example
   * 100
   */
  instanceAmount?: number;
  /**
   * @remarks
   * The total number of vCPUs for instances supported by the elasticity assurance. When you call the API operation, the system calculates the number of instances to be supported by the elasticity assurance based on the specified InstanceType parameter and rounds up the result.
   * 
   * > When you call the API operation to query the price of an elasticity assurance, you can specify only one of the InstanceCpuCoreCount and InstanceAmount parameters.
   * 
   * @example
   * 1024
   */
  instanceCpuCoreCount?: number;
  /**
   * @remarks
   * The network type of the instance. Valid values:
   * 
   * - vpc: VPC.
   * - classic: classic network. The classic network is discontinued. For more information, see [Discontinuation notice](https://help.aliyun.com/document_detail/2833134.html).
   * 
   * Default value: vpc.
   * 
   * @example
   * vpc
   */
  instanceNetworkType?: string;
  /**
   * @remarks
   * The instance type. When the `ResourceType` parameter is set to `instance`, you must specify this parameter. For more information, see [Instance families](https://help.aliyun.com/document_detail/25378.html). You can also call the [DescribeInstanceTypes](https://help.aliyun.com/document_detail/25620.html) operation to obtain the most recent instance type list.
   * 
   * @example
   * ecs.g6.large
   */
  instanceType?: string;
  /**
   * @remarks
   * The instance type. Currently, only a single instance type can be specified for the unlimited assurance service.
   * 
   * @example
   * ["ecs.t6-c1m1.large"]
   */
  instanceTypeList?: string[];
  /**
   * @remarks
   * The billing method for network bandwidth. Valid values:
   * 
   * - PayByBandwidth: pay-by-bandwidth.
   * - PayByTraffic: pay-by-traffic.
   * 
   * Default value: PayByTraffic.
   * 
   * @example
   * PayByTraffic
   */
  internetChargeType?: string;
  /**
   * @remarks
   * The maximum outbound public bandwidth. Unit: Mbit/s. Valid values: 0 to 100.
   * 
   * Default value: 0.
   * 
   * @example
   * 5
   */
  internetMaxBandwidthOut?: number;
  /**
   * @remarks
   * Specifies whether the queried instance is an I/O optimized instance. Valid values:
   * 
   * - none: The instance is not I/O optimized.
   * - optimized: The instance is I/O optimized.
   * 
   * When the InstanceType parameter is set to a [Generation I](https://help.aliyun.com/document_detail/55263.html) instance type, the default value is none.
   * 
   * When the InstanceType parameter is set to a non-[Generation I](https://help.aliyun.com/document_detail/55263.html) instance type, the default value is optimized.
   * 
   * @example
   * optimized
   */
  ioOptimized?: string;
  /**
   * @remarks
   * The Internet service provider. Valid values: 
   * - cmcc: China Mobile.
   * - telecom: China Telecom.
   * - unicom: China Unicom.
   * - multiCarrier: multi-ISP.
   * 
   * @example
   * cmcc
   */
  isp?: string;
  /**
   * @remarks
   * The payment type of the reserved instance. Valid values:
   * 
   * - No Upfront: no upfront.
   * - Partial Upfront: partial upfront.
   * - All Upfront: all upfront.
   * 
   * @example
   * All Upfront
   */
  offeringType?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The billing cycle of the Elastic Compute Service (ECS) instance. Valid values:
   * 
   * <props="china">
   * - When the PriceUnit parameter is set to Month: 1 to 9.
   * - When the PriceUnit parameter is set to Year: 1 to 5.
   * - When the PriceUnit parameter is set to Hour: 1.
   * - When the PriceUnit parameter is set to Week: 1 to 4.
   * 
   * 
   * 
   * <props="intl">
   * - When the PriceUnit parameter is set to Month: 1 to 9.
   * - When the PriceUnit parameter is set to Year: 1 to 5.
   * - When the PriceUnit parameter is set to Hour: 1.
   * 
   * 
   * 
   * Default value: 1.
   * 
   * @example
   * 1
   */
  period?: number;
  /**
   * @remarks
   * The operating system type of the image used by the instance. Valid values: 
   * - Windows: Windows Server operating systems.
   * - Linux: Linux and Unix-like operating systems.
   * 
   * @example
   * Linux
   */
  platform?: string;
  /**
   * @remarks
   * The unit of the billing cycle for Elastic Compute Service (ECS). Valid values:
   * 
   * <props="china">
   * - Month: monthly billing.
   * - Year: yearly billing.
   * - Hour (default): hourly billing.
   * - Week: weekly billing.
   * 
   * 
   * 
   * <props="intl">
   * - Month: monthly billing.
   * - Year: yearly billing.
   * - Hour (default): hourly billing.
   * 
   * @example
   * Year
   */
  priceUnit?: string;
  /**
   * @remarks
   * The recurrence rules for the scheduled elasticity assurance.
   * 
   * <props="china">
   * 
   * > The scheduled elasticity assurance feature is available only in specific regions and for specific users. If you want to use this feature, [submit a ticket](https://selfservice.console.aliyun.com/ticket/createIndex).
   * 
   * 
   * 
   * <props="intl">
   * 
   * > The scheduled elasticity assurance feature is available only in specific regions and for specific users. If you want to use this feature, [submit a ticket](https://smartservice.console.aliyun.com/service/create-ticket-intl).
   */
  recurrenceRules?: DescribePriceRequestRecurrenceRules[];
  /**
   * @remarks
   * The region ID. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/25609.html) operation to query the most recent region list.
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
   * The type of the target resource. Valid values:
   * - instance: queries the latest prices of ECS instances. When this value is used, you must specify the `InstanceType` parameter.
   * - disk: queries the latest prices of cloud disks. When this value is used, you must specify the `DataDisk.1.Category` and `DataDisk.1.Size` parameters.
   * - diskperformance: queries the latest prices of the provisioned performance of ESSD AutoPL disks. You must specify the `DataDisk.1.Category` and `DataDisk.1.ProvisionedIops` parameters.
   * - bandwidth: queries the latest prices of bandwidth.
   * - ddh: queries the latest prices of dedicated hosts.
   * - ElasticityAssurance: queries the prices of elasticity assurances. When this value is used, you must specify the `InstanceType` parameter.
   * - CapacityReservation: queries the prices of capacity reservations. When this value is used, you must specify the `InstanceType` parameter.
   * 
   * Default value: instance.
   * 
   * @example
   * instance
   */
  resourceType?: string;
  /**
   * @remarks
   * The scope of the reserved instance. Valid values: 
   *    
   * - Region: region-level. 
   * - Zone: zone-level.
   * 
   * Default value: Region.
   * 
   * @example
   * Zone
   */
  scope?: string;
  /**
   * @remarks
   * The protection period of the spot instance. Unit: hours. Default value: 1. Valid values:
   * - 1: Alibaba Cloud guarantees that the spot instance runs for 1 hour after it is created and is not subject to automatic release. After 1 hour, the system automatically compares your bid with the marketplace price and checks resource inventory to determine whether to retain or revoke the spot instance.
   * - 0: Alibaba Cloud does not guarantee that the spot instance runs for 1 hour after it is created. The system automatically compares your bid with the marketplace price and checks resource inventory to determine whether to retain or revoke the spot instance.
   * 
   * Alibaba Cloud sends a notification through an ECS system event 5 minutes before the spot instance is revoked. Spot instances support billing by the second. We recommend that you select an appropriate protection period based on the execution duration of your specific tasks.
   * 
   * > This parameter takes effect only when SpotStrategy is set to SpotWithPriceLimit or SpotAsPriceGo.
   * 
   * @example
   * 1
   */
  spotDuration?: number;
  /**
   * @remarks
   * The preemption policy for the pay-as-you-go instance. Valid values:
   * - NoSpot: regular pay-as-you-go instance.
   * - SpotWithPriceLimit: spot instance with a specified maximum price.
   * - SpotAsPriceGo: spot instance for which the system automatically bids up to the pay-as-you-go price.
   * 
   * Default value: NoSpot.
   * 
   * > This parameter takes effect only when `PriceUnit` is set to `Hour` and `Period` is set to `1`. The default value of `PriceUnit` is `Hour` and the default value of `Period` is `1`. Therefore, you do not need to specify `PriceUnit` and `Period` when you configure this parameter.
   * 
   * @example
   * NoSpot
   */
  spotStrategy?: string;
  /**
   * @remarks
   * The effective period of the scheduled elasticity assurance service. Specify the time in the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time must be in UTC. For more information, see [ISO 8601](https://help.aliyun.com/document_detail/25696.html).
   * 
   * @example
   * 2020-10-30T06:32:00Z
   */
  startTime?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * > The prices of spot instances may vary across zones. When you query the prices of spot instances, we recommend that you specify ZoneId to query the prices in a specific zone.
   * 
   * @example
   * cn-hagzhou-i
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      dataDisk: 'DataDisk',
      schedulerOptions: 'SchedulerOptions',
      systemDisk: 'SystemDisk',
      amount: 'Amount',
      assuranceTimes: 'AssuranceTimes',
      capacity: 'Capacity',
      dedicatedHostType: 'DedicatedHostType',
      imageId: 'ImageId',
      instanceAmount: 'InstanceAmount',
      instanceCpuCoreCount: 'InstanceCpuCoreCount',
      instanceNetworkType: 'InstanceNetworkType',
      instanceType: 'InstanceType',
      instanceTypeList: 'InstanceTypeList',
      internetChargeType: 'InternetChargeType',
      internetMaxBandwidthOut: 'InternetMaxBandwidthOut',
      ioOptimized: 'IoOptimized',
      isp: 'Isp',
      offeringType: 'OfferingType',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      period: 'Period',
      platform: 'Platform',
      priceUnit: 'PriceUnit',
      recurrenceRules: 'RecurrenceRules',
      regionId: 'RegionId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      resourceType: 'ResourceType',
      scope: 'Scope',
      spotDuration: 'SpotDuration',
      spotStrategy: 'SpotStrategy',
      startTime: 'StartTime',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataDisk: { 'type': 'array', 'itemType': DescribePriceRequestDataDisk },
      schedulerOptions: DescribePriceRequestSchedulerOptions,
      systemDisk: DescribePriceRequestSystemDisk,
      amount: 'number',
      assuranceTimes: 'string',
      capacity: 'number',
      dedicatedHostType: 'string',
      imageId: 'string',
      instanceAmount: 'number',
      instanceCpuCoreCount: 'number',
      instanceNetworkType: 'string',
      instanceType: 'string',
      instanceTypeList: { 'type': 'array', 'itemType': 'string' },
      internetChargeType: 'string',
      internetMaxBandwidthOut: 'number',
      ioOptimized: 'string',
      isp: 'string',
      offeringType: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      period: 'number',
      platform: 'string',
      priceUnit: 'string',
      recurrenceRules: { 'type': 'array', 'itemType': DescribePriceRequestRecurrenceRules },
      regionId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      resourceType: 'string',
      scope: 'string',
      spotDuration: 'number',
      spotStrategy: 'string',
      startTime: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.dataDisk)) {
      $dara.Model.validateArray(this.dataDisk);
    }
    if(this.schedulerOptions && typeof (this.schedulerOptions as any).validate === 'function') {
      (this.schedulerOptions as any).validate();
    }
    if(this.systemDisk && typeof (this.systemDisk as any).validate === 'function') {
      (this.systemDisk as any).validate();
    }
    if(Array.isArray(this.instanceTypeList)) {
      $dara.Model.validateArray(this.instanceTypeList);
    }
    if(Array.isArray(this.recurrenceRules)) {
      $dara.Model.validateArray(this.recurrenceRules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

