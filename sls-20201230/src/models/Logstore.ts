// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { EncryptConf } from "./EncryptConf";
import { ShardingPolicy } from "./ShardingPolicy";


export class Logstore extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to record public IP addresses. Default value: false.
   * 
   * - true: records public IP addresses.
   * - false: does not record public IP addresses.
   * 
   * @example
   * false
   */
  appendMeta?: boolean;
  /**
   * @remarks
   * Specifies whether to enable automatic sharding.
   * 
   * - true: Enables automatic sharding.
   * - false: Disables automatic sharding.
   * 
   * @example
   * true
   */
  autoSplit?: boolean;
  /**
   * @remarks
   * The time when the Logstore was created. The value is a UNIX timestamp representing the number of seconds that have elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * @example
   * 1453949705
   */
  createTime?: number;
  /**
   * @remarks
   * Specifies whether to enable the log modification and deletion feature.
   * 
   * @example
   * true
   */
  enableModify?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the WebTracking feature. Default value: false.
   * 
   * - true: enables WebTracking.
   * - false: disables WebTracking.
   * 
   * @example
   * false
   */
  enableTracking?: boolean;
  /**
   * @remarks
   * The data encryption configuration.
   */
  encryptConf?: EncryptConf;
  /**
   * @remarks
   * The retention period of data in the hot tier of the Logstore. Minimum value: 30. Unit: days.
   * 
   * @example
   * 60
   */
  hotTtl?: number;
  /**
   * @remarks
   * The retention period of data in the infrequent access (IA) tier.
   * 
   * @example
   * 30
   */
  infrequentAccessTTL?: number;
  /**
   * @remarks
   * The time when the Logstore was last updated. The value is a UNIX timestamp representing the number of seconds that have elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * @example
   * 1524155379
   */
  lastModifyTime?: number;
  /**
   * @remarks
   * The name of the Logstore.
   * 
   * This parameter is required.
   * 
   * @example
   * my-logstore
   */
  logstoreName?: string;
  /**
   * @remarks
   * The maximum number of shards for automatic sharding. Minimum value: 1. Maximum value: 64.
   * 
   * @example
   * 6
   */
  maxSplitShard?: number;
  /**
   * @remarks
   * Simple Log Service provides two types of Logstores: Standard and Query.
   * 
   * - **standard**: supports the all-in-one data analytics feature of Simple Log Service and is suitable for scenarios such as real-time monitoring, interactive analysis, and building full-stack observability systems.
   * - **query**: supports high-performance queries. The index traffic fee is about half of that of the Standard type, but SQL analysis is not supported. It is suitable for scenarios with large data volumes, long retention periods (weeks or months), and no log analysis requirements.
   * 
   * @example
   * standard
   */
  mode?: string;
  /**
   * @remarks
   * IngestProcessor ID
   * 
   * @example
   * ingest-processor-1756802123-953901
   */
  processorId?: string;
  /**
   * @remarks
   * The product type to which the logs belong.
   * 
   * @example
   * aliyun
   */
  productType?: string;
  /**
   * @remarks
   * The resource group.
   * 
   * @example
   * rg-acf******sq
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The number of shards.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  shardCount?: number;
  /**
   * @remarks
   * The hash-based write configuration.
   */
  shardingPolicy?: ShardingPolicy;
  /**
   * @remarks
   * The log type to query. Valid values:
   * 
   * - Metrics: time series storage.
   * - None: non-time series storage.
   * 
   * @example
   * Metrics
   */
  telemetryType?: string;
  /**
   * @remarks
   * The data retention period, in days. Valid values: 1 to 3650. A value of 3650 indicates permanent retention.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  ttl?: number;
  static names(): { [key: string]: string } {
    return {
      appendMeta: 'appendMeta',
      autoSplit: 'autoSplit',
      createTime: 'createTime',
      enableModify: 'enableModify',
      enableTracking: 'enable_tracking',
      encryptConf: 'encrypt_conf',
      hotTtl: 'hot_ttl',
      infrequentAccessTTL: 'infrequentAccessTTL',
      lastModifyTime: 'lastModifyTime',
      logstoreName: 'logstoreName',
      maxSplitShard: 'maxSplitShard',
      mode: 'mode',
      processorId: 'processorId',
      productType: 'productType',
      resourceGroupId: 'resourceGroupId',
      shardCount: 'shardCount',
      shardingPolicy: 'shardingPolicy',
      telemetryType: 'telemetryType',
      ttl: 'ttl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appendMeta: 'boolean',
      autoSplit: 'boolean',
      createTime: 'number',
      enableModify: 'boolean',
      enableTracking: 'boolean',
      encryptConf: EncryptConf,
      hotTtl: 'number',
      infrequentAccessTTL: 'number',
      lastModifyTime: 'number',
      logstoreName: 'string',
      maxSplitShard: 'number',
      mode: 'string',
      processorId: 'string',
      productType: 'string',
      resourceGroupId: 'string',
      shardCount: 'number',
      shardingPolicy: ShardingPolicy,
      telemetryType: 'string',
      ttl: 'number',
    };
  }

  validate() {
    if(this.encryptConf && typeof (this.encryptConf as any).validate === 'function') {
      (this.encryptConf as any).validate();
    }
    if(this.shardingPolicy && typeof (this.shardingPolicy as any).validate === 'function') {
      (this.shardingPolicy as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

