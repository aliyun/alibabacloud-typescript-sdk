// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAutoScalingConfigResponseBodyDataBandwidth extends $dara.Model {
  /**
   * @remarks
   * The threshold of the average bandwidth usage that triggers automatic bandwidth downgrade. Unit: %.
   * 
   * @example
   * 30
   */
  bandwidthUsageLowerThreshold?: number;
  /**
   * @remarks
   * The threshold of the average bandwidth usage that triggers automatic bandwidth upgrade. Unit: %.
   * 
   * @example
   * 70
   */
  bandwidthUsageUpperThreshold?: number;
  /**
   * @remarks
   * Indicates whether automatic bandwidth downgrade is enabled. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  downgrade?: boolean;
  /**
   * @remarks
   * The observation window for automatic bandwidth upgrade. The return value consists of a numeric value and a time unit suffix. The time unit suffixes are described as follows:
   * 
   * - **s**: seconds.
   * - **m**: minutes.
   * - **h**: hours.
   * - **d**: days. 
   * 
   * > For example, **5m** indicates 5 minutes.
   * 
   * @example
   * 5m
   */
  observationWindowSize?: string;
  /**
   * @remarks
   * Indicates whether automatic bandwidth upgrade is enabled. Valid values:
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  upgrade?: boolean;
  static names(): { [key: string]: string } {
    return {
      bandwidthUsageLowerThreshold: 'BandwidthUsageLowerThreshold',
      bandwidthUsageUpperThreshold: 'BandwidthUsageUpperThreshold',
      downgrade: 'Downgrade',
      observationWindowSize: 'ObservationWindowSize',
      upgrade: 'Upgrade',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bandwidthUsageLowerThreshold: 'number',
      bandwidthUsageUpperThreshold: 'number',
      downgrade: 'boolean',
      observationWindowSize: 'string',
      upgrade: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAutoScalingConfigResponseBodyDataResource extends $dara.Model {
  /**
   * @remarks
   * The CPU scaling increment.
   * 
   * @example
   * 2
   */
  cpuStep?: number;
  /**
   * @remarks
   * The threshold of the average CPU utilization that triggers automatic scale-up for local resources. Unit: %.
   * 
   * @example
   * 70
   */
  cpuUsageUpperThreshold?: number;
  /**
   * @remarks
   * The observation window for scale-down. The return value consists of a numeric value and a time unit suffix. The time unit suffixes are described as follows:
   * 
   * - **s**: seconds.
   * - **m**: minutes.
   * - **h**: hours.
   * - **d**: days. 
   * 
   * > For example, **5m** indicates 5 minutes.
   * 
   * @example
   * 5m
   */
  downgradeObservationWindowSize?: string;
  /**
   * @remarks
   * Indicates whether elastic scaling for local resources is enabled. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  enable?: boolean;
  /**
   * @remarks
   * The observation window for scale-up. The return value consists of a numeric value and a time unit suffix. The time unit suffixes are described as follows:
   * 
   * - **s**: seconds.
   * - **m**: minutes.
   * - **h**: hours.
   * - **d**: days. 
   * 
   * > For example, **5m** indicates 5 minutes.
   * 
   * @example
   * 5m
   */
  upgradeObservationWindowSize?: string;
  static names(): { [key: string]: string } {
    return {
      cpuStep: 'CpuStep',
      cpuUsageUpperThreshold: 'CpuUsageUpperThreshold',
      downgradeObservationWindowSize: 'DowngradeObservationWindowSize',
      enable: 'Enable',
      upgradeObservationWindowSize: 'UpgradeObservationWindowSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cpuStep: 'number',
      cpuUsageUpperThreshold: 'number',
      downgradeObservationWindowSize: 'string',
      enable: 'boolean',
      upgradeObservationWindowSize: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAutoScalingConfigResponseBodyDataShard extends $dara.Model {
  /**
   * @remarks
   * Indicates whether automatic shard removal is enabled. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  downgrade?: boolean;
  /**
   * @remarks
   * The observation window for automatic shard removal. The return value consists of a numeric value and a time unit suffix. The time unit suffixes are described as follows:
   * - **s**: seconds.
   * - **m**: minutes.
   * - **h**: hours.
   * - **d**: days. 
   * 
   * > For example, **1d** indicates 1 day.
   * 
   * @example
   * 1d
   */
  downgradeObservationWindowSize?: string;
  /**
   * @remarks
   * The maximum total number of shards for the instance.
   * 
   * @example
   * 16
   */
  maxShards?: number;
  /**
   * @remarks
   * The threshold of the average memory utilization that triggers automatic shard removal. Unit: %.
   * 
   * @example
   * 30
   */
  memUsageLowerThreshold?: number;
  /**
   * @remarks
   * The threshold of the average memory utilization that triggers automatic shard addition. Unit: %.
   * 
   * @example
   * 70
   */
  memUsageUpperThreshold?: number;
  /**
   * @remarks
   * The minimum total number of shards for the instance.
   * 
   * @example
   * 4
   */
  minShards?: number;
  /**
   * @remarks
   * Indicates whether automatic shard addition is enabled. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  upgrade?: boolean;
  /**
   * @remarks
   * The observation window for automatic shard addition. The return value consists of a numeric value and a time unit suffix. The time unit suffixes are described as follows:
   * 
   * - **s**: seconds.
   * - **m**: minutes.
   * - **h**: hours.
   * - **d**: days. 
   * 
   * > For example, **5m** indicates 5 minutes.
   * 
   * @example
   * 5m
   */
  upgradeObservationWindowSize?: string;
  static names(): { [key: string]: string } {
    return {
      downgrade: 'Downgrade',
      downgradeObservationWindowSize: 'DowngradeObservationWindowSize',
      maxShards: 'MaxShards',
      memUsageLowerThreshold: 'MemUsageLowerThreshold',
      memUsageUpperThreshold: 'MemUsageUpperThreshold',
      minShards: 'MinShards',
      upgrade: 'Upgrade',
      upgradeObservationWindowSize: 'UpgradeObservationWindowSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      downgrade: 'boolean',
      downgradeObservationWindowSize: 'string',
      maxShards: 'number',
      memUsageLowerThreshold: 'number',
      memUsageUpperThreshold: 'number',
      minShards: 'number',
      upgrade: 'boolean',
      upgradeObservationWindowSize: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAutoScalingConfigResponseBodyDataSpec extends $dara.Model {
  /**
   * @remarks
   * The cool-down period. The return value consists of a numeric value and a time unit suffix. The time unit suffixes are described as follows:
   * 
   * - **s**: seconds.
   * - **m**: minutes.
   * - **h**: hours.
   * - **d**: days. 
   * 
   * > For example, **5m** indicates 5 minutes.
   * 
   * @example
   * 5m
   */
  coolDownTime?: string;
  /**
   * @remarks
   * The threshold of the average CPU utilization that triggers automatic scale-up for instance specifications. Unit: %.
   * 
   * @example
   * 70
   */
  cpuUsageUpperThreshold?: number;
  /**
   * @remarks
   * Indicates whether automatic scale-down for instance specifications is enabled. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  downgrade?: boolean;
  /**
   * @remarks
   * The maximum number of read-only nodes for the instance.
   * 
   * @example
   * 10
   */
  maxReadOnlyNodes?: number;
  /**
   * @remarks
   * The upper limit of the specification for automatic scale-up. For details, see the product specification documents for each database instance:
   * <props="china">
   * 
   * - For PolarDB for MySQL Cluster Edition, see [Compute node specifications](https://help.aliyun.com/document_detail/102542.html).
   * - For ApsaraDB RDS for MySQL high availability series cloud disk edition, see [Product specifications](https://help.aliyun.com/document_detail/276974.html).
   * - For ApsaraDB for Redis community cloud disk edition, see [Instance specifications](https://help.aliyun.com/document_detail/144986.html).
   * 
   * 
   * 
   * <props="intl">
   * 
   * - For PolarDB for MySQL Cluster Edition, see [Compute node specifications](https://help.aliyun.com/document_detail/102542.html).
   * - For ApsaraDB RDS for MySQL high availability series cloud disk edition, see [Product specifications](https://help.aliyun.com/document_detail/276974.html).
   * 
   * @example
   * polar.mysql.x8.12xlarge
   */
  maxSpec?: string;
  /**
   * @remarks
   * The threshold of the average memory utilization that triggers automatic scale-up for instance specifications. Unit: %.
   * 
   * @example
   * 70
   */
  memUsageUpperThreshold?: number;
  /**
   * @remarks
   * The observation window. The return value consists of a numeric value and a time unit suffix. The time unit suffixes are described as follows:
   * 
   * - **s**: seconds.
   * - **m**: minutes.
   * - **h**: hours.
   * - **d**: days. 
   * 
   * > For example, **5m** indicates 5 minutes.
   * 
   * @example
   * 5m
   */
  observationWindowSize?: string;
  /**
   * @remarks
   * Indicates whether automatic scale-up for instance specifications is enabled. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  upgrade?: boolean;
  static names(): { [key: string]: string } {
    return {
      coolDownTime: 'CoolDownTime',
      cpuUsageUpperThreshold: 'CpuUsageUpperThreshold',
      downgrade: 'Downgrade',
      maxReadOnlyNodes: 'MaxReadOnlyNodes',
      maxSpec: 'MaxSpec',
      memUsageUpperThreshold: 'MemUsageUpperThreshold',
      observationWindowSize: 'ObservationWindowSize',
      upgrade: 'Upgrade',
    };
  }

  static types(): { [key: string]: any } {
    return {
      coolDownTime: 'string',
      cpuUsageUpperThreshold: 'number',
      downgrade: 'boolean',
      maxReadOnlyNodes: 'number',
      maxSpec: 'string',
      memUsageUpperThreshold: 'number',
      observationWindowSize: 'string',
      upgrade: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAutoScalingConfigResponseBodyDataStorage extends $dara.Model {
  /**
   * @remarks
   * The threshold of the average storage utilization that triggers automatic storage scaling. Unit: %.
   * 
   * @example
   * 70
   */
  diskUsageUpperThreshold?: number;
  /**
   * @remarks
   * The upper limit of the storage capacity. Unit: GB.
   * 
   * @example
   * 32000
   */
  maxStorage?: number;
  /**
   * @remarks
   * Indicates whether automatic storage scaling is enabled. Valid values:
   * 
   * - **true**: Yes.
   * - **false**: No.
   * 
   * @example
   * true
   */
  upgrade?: boolean;
  static names(): { [key: string]: string } {
    return {
      diskUsageUpperThreshold: 'DiskUsageUpperThreshold',
      maxStorage: 'MaxStorage',
      upgrade: 'Upgrade',
    };
  }

  static types(): { [key: string]: any } {
    return {
      diskUsageUpperThreshold: 'number',
      maxStorage: 'number',
      upgrade: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAutoScalingConfigResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The elastic scaling feature configuration for instance bandwidth.
   */
  bandwidth?: DescribeAutoScalingConfigResponseBodyDataBandwidth;
  /**
   * @remarks
   * The elastic scaling feature configuration for local resources of the instance.
   */
  resource?: DescribeAutoScalingConfigResponseBodyDataResource;
  /**
   * @remarks
   * The elastic scaling feature configuration for instance shards.
   */
  shard?: DescribeAutoScalingConfigResponseBodyDataShard;
  /**
   * @remarks
   * The elastic scaling feature configuration for instance specifications.
   */
  spec?: DescribeAutoScalingConfigResponseBodyDataSpec;
  /**
   * @remarks
   * The automatic storage scaling feature configuration for instance storage.
   */
  storage?: DescribeAutoScalingConfigResponseBodyDataStorage;
  static names(): { [key: string]: string } {
    return {
      bandwidth: 'Bandwidth',
      resource: 'Resource',
      shard: 'Shard',
      spec: 'Spec',
      storage: 'Storage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bandwidth: DescribeAutoScalingConfigResponseBodyDataBandwidth,
      resource: DescribeAutoScalingConfigResponseBodyDataResource,
      shard: DescribeAutoScalingConfigResponseBodyDataShard,
      spec: DescribeAutoScalingConfigResponseBodyDataSpec,
      storage: DescribeAutoScalingConfigResponseBodyDataStorage,
    };
  }

  validate() {
    if(this.bandwidth && typeof (this.bandwidth as any).validate === 'function') {
      (this.bandwidth as any).validate();
    }
    if(this.resource && typeof (this.resource as any).validate === 'function') {
      (this.resource as any).validate();
    }
    if(this.shard && typeof (this.shard as any).validate === 'function') {
      (this.shard as any).validate();
    }
    if(this.spec && typeof (this.spec as any).validate === 'function') {
      (this.spec as any).validate();
    }
    if(this.storage && typeof (this.storage as any).validate === 'function') {
      (this.storage as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAutoScalingConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The returned status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The elastic scaling feature configuration of the instance.
   */
  data?: DescribeAutoScalingConfigResponseBodyData;
  /**
   * @remarks
   * The returned message.
   * 
   * > If the request is successful, **Successful** is returned. If the request fails, an error message such as an error code is returned.
   * 
   * @example
   * Successful
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * B6D17591-B48B-4D31-9CD6-9B9796B2****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * 
   * - **true**: The request was successful.
   * - **false**: The request failed.
   * 
   * @example
   * true
   */
  success?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: DescribeAutoScalingConfigResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'string',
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

