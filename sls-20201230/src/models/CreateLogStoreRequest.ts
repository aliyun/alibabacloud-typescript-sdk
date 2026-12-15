// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { EncryptConf } from "./EncryptConf";
import { ShardingPolicy } from "./ShardingPolicy";


export class CreateLogStoreRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to record the **public IP address** and **log receiving time**. Default value: false.
   * 
   * - true: enables the feature to record the public IP address and log receiving time. After this feature is enabled, Simple Log Service automatically adds the public IP address of the device from which the logs originate and the time when the logs arrive at the server to the tag field of the logs.
   * - false: disables the feature to record the public IP address and log receiving time.
   * 
   * @example
   * false
   */
  appendMeta?: boolean;
  /**
   * @remarks
   * Specifies whether to enable automatic sharding. After this feature is enabled, if the log write traffic continuously exceeds the limit, automatic sharding is triggered to improve the write capacity. When you enable automatic sharding, you must configure the maxSplitShard parameter.
   * 
   * @example
   * true
   */
  autoSplit?: boolean;
  /**
   * @remarks
   * Specifies whether to enable log modification and deletion.
   */
  enableModify?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the WebTracking feature. Default value: false. You can use the WebTracking feature to collect and analyze user behavior data in browsers or mini programs, such as page views, purchase records, and time on site.
   * 
   * @example
   * false
   */
  enableTracking?: boolean;
  /**
   * @remarks
   * The encryption configuration structure, which includes the enable, encrypt_type, and user_cmk_info parameters. For more information, see [EncryptConf](https://help.aliyun.com/document_detail/409461.html).
   * 
   * Example 1 (Enable default encryption configuration):
   * ```
   * {
   *     "enable": true,
   *     "encrypt_conf": "default"
   * }
   * ```
   * Example 2 (Enable BYOK encryption):
   * ```
   * {
   *     "enable": true,
   *     "encrypt_conf": "default",
   *     "user_cmk_info": {
   *         "cmk_key_id": "xxxxx",
   *         "arn": "acs:ram::112340000000:role/rolename",
   *         "region": "cn-hangzhou"
   *     }
   * }
   * ```
   */
  encryptConf?: EncryptConf;
  /**
   * @remarks
   * The retention period of data in the hot tier of the Logstore. Unit: days. Minimum value: 7. The maximum value cannot exceed the value of the ttl parameter. By default, all data is stored in the hot tier within the ttl period.
   * 
   * When the storage time of data exceeds the configured hot data retention period, the data is transitioned to the infrequent access (IA) tier. When you enable the IA tier, the hot data retention period must be at least 7 days. For more information, see [Intelligent tiering](https://help.aliyun.com/document_detail/308645.html).
   * 
   * Examples:
   * - Scenario 1 (Enable only the hot tier for 30 days): `{"ttl": 30}` or `{"ttl": 30, "hot_ttl": 30}`
   * - Scenario 2 (Enable the hot tier for 7 days and the IA tier for 23 days): `{"ttl": 30, "hot_ttl": 7}`
   * 
   * @example
   * 60
   */
  hotTtl?: number;
  /**
   * @remarks
   * The IA tier. No minimum retention period is required, but data must be retained for at least 30 days before being transitioned to the archive tier.
   * 
   * When the log retention period is greater than the sum of the hot tier retention period and the IA tier retention period, the remaining retention period is applied to the archive tier.
   * 
   * Examples:
   * - Scenario 1 (Enable the hot tier for 7 days and the IA tier for 23 days): `{"ttl": 30, "hot_ttl": 7}`
   * - Scenario 2 (Enable the hot tier for 7 days, the IA tier for 30 days, and the archive tier for 60 days): `{"ttl": 97, "hot_ttl": 7, "infrequentAccessTTL": 30}`
   * - Scenario 3 (Enable the hot tier for 60 days, the IA tier for 0 days, and the archive tier for 60 days): `{"ttl": 120, "hot_ttl": 60, "infrequentAccessTTL": 0}`
   * 
   * @example
   * 30
   */
  infrequentAccessTTL?: number;
  /**
   * @remarks
   * The name of the Logstore. The name must meet the following rules:
   * 
   * - The Logstore name must be unique within the same project.
   * - The name can contain only lowercase letters, digits, hyphens (-), and underscores (_).
   * - The name must start and end with a lowercase letter or a digit.
   * - The name must be 2 to 63 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * my-logstore
   */
  logstoreName?: string;
  /**
   * @remarks
   * The maximum number of shards for automatic sharding. Minimum value: 1. Maximum value: 256.
   * 
   * > This parameter is required when the autoSplit parameter is set to true.
   * 
   * @example
   * 64
   */
  maxSplitShard?: number;
  /**
   * @remarks
   * Simple Log Service provides two types of Logstores: Standard and Query.
   * 
   * - **standard**: supports the all-in-one data analytics feature of Simple Log Service. It is suitable for scenarios such as real-time monitoring, interactive analysis, and building a complete observability system.
   * - **query**: supports high-performance queries. The index traffic fee is about half of that of the Standard type, but SQL analysis is not supported. It is suitable for scenarios with large data volumes, long storage periods (weeks or months), and no log analysis requirements.
   * 
   * @example
   * standard
   */
  mode?: string;
  /**
   * @remarks
   * The ID of the write processor.
   * 
   * @example
   * processor-nginx-parser-001
   */
  processorId?: string;
  /**
   * @remarks
   * The ID of the resource group. After you specify this parameter, the Logstore is associated with the resource group.
   * 
   * @example
   * rg-xxxxxxxx
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The number of shards.
   * 
   * > This operation does not support updating the number of shards. You can modify the number of shards only by calling the SplitShard or MergeShards operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  shardCount?: number;
  /**
   * @remarks
   * The hash write configuration. When data is written, logs are routed to shards based on the configured hash policy. Before configuration, ensure that the hash ranges of the shards are even. This may affect the write capacity, so configure it with caution.
   */
  shardingPolicy?: ShardingPolicy;
  /**
   * @remarks
   * The observable data type. Default value: log data. Valid values:
   * 
   * - **None**: log data. This is the default value.
   * - **Metrics**: time series data.
   * 
   * @example
   * None
   */
  telemetryType?: string;
  /**
   * @remarks
   * The data retention period. Unit: days. Valid values: 1 to 3650. A value of 3650 indicates permanent retention.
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
      enableModify: 'enableModify',
      enableTracking: 'enable_tracking',
      encryptConf: 'encrypt_conf',
      hotTtl: 'hot_ttl',
      infrequentAccessTTL: 'infrequentAccessTTL',
      logstoreName: 'logstoreName',
      maxSplitShard: 'maxSplitShard',
      mode: 'mode',
      processorId: 'processorId',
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
      enableModify: 'boolean',
      enableTracking: 'boolean',
      encryptConf: EncryptConf,
      hotTtl: 'number',
      infrequentAccessTTL: 'number',
      logstoreName: 'string',
      maxSplitShard: 'number',
      mode: 'string',
      processorId: 'string',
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

