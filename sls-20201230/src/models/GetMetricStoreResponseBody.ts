// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ShardingPolicy } from "./ShardingPolicy";


export class GetMetricStoreResponseBodyEncryptConfUserCmkInfo extends $dara.Model {
  /**
   * @remarks
   * The ARN of the RAM role.
   * 
   * This parameter is required.
   * 
   * @example
   * acs:ram::13234:role/logsource
   */
  arn?: string;
  /**
   * @remarks
   * The key ID of the customer master key (CMK).
   * 
   * This parameter is required.
   * 
   * @example
   * f5136b95-2420-ab31-xxxxxxxxx
   */
  cmkKeyId?: string;
  /**
   * @remarks
   * The region where the customer master key (CMK) resides. This master key is used for encryption.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      arn: 'arn',
      cmkKeyId: 'cmkKeyId',
      regionId: 'regionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      arn: 'string',
      cmkKeyId: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMetricStoreResponseBodyEncryptConf extends $dara.Model {
  /**
   * @remarks
   * Specifies whether data encryption is enabled.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  enable?: boolean;
  /**
   * @remarks
   * The encryption algorithm.
   * 
   * @example
   * default
   */
  encryptType?: string;
  /**
   * @remarks
   * The Bring Your Own Key (BYOK) configuration. If this parameter is not configured, the service key of Simple Log Service is used.
   * 
   * @example
   * {
   * 		"cmkKeyId": "f5136b95-2420-ab31-xxxxxxxxx",
   * 		"arn": "acs:ram::13234:role/logsource",
   * 		"regionId": "cn-hangzhou"
   * }
   */
  userCmkInfo?: GetMetricStoreResponseBodyEncryptConfUserCmkInfo;
  static names(): { [key: string]: string } {
    return {
      enable: 'enable',
      encryptType: 'encryptType',
      userCmkInfo: 'userCmkInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enable: 'boolean',
      encryptType: 'string',
      userCmkInfo: GetMetricStoreResponseBodyEncryptConfUserCmkInfo,
    };
  }

  validate() {
    if(this.userCmkInfo && typeof (this.userCmkInfo as any).validate === 'function') {
      (this.userCmkInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMetricStoreResponseBody extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to record the public IP addresses and the time when logs are received.
   * 
   * @example
   * false
   */
  appendMeta?: boolean;
  /**
   * @remarks
   * Specifies whether automatic sharding is enabled.
   * 
   * @example
   * true
   */
  autoSplit?: boolean;
  /**
   * @remarks
   * The time when the Metricstore was created. The value is a UNIX timestamp.
   * 
   * @example
   * 1698933894
   */
  createTime?: number;
  /**
   * @remarks
   * The data encryption configuration.
   * 
   * @example
   * {
   * 	"enable": "true",
   * 	"encryptType": "default",
   * 	"userCmkInfo": {
   * 		"cmkKeyId": "f5136b95-2420-ab31-xxxxxxxxx",
   * 		"arn": "acs:ram::13234:role/logsource",
   * 		"regionId": "cn-hangzhou"
   * 	}
   * }
   */
  encryptConf?: GetMetricStoreResponseBodyEncryptConf;
  /**
   * @remarks
   * The retention period of data in the hot tier. Unit: days.
   * 
   * @example
   * 60
   */
  hotTtl?: number;
  /**
   * @remarks
   * The retention period of data in the infrequent access (IA) tier. Unit: days.
   * 
   * @example
   * 30
   */
  infrequentAccessTTL?: number;
  /**
   * @remarks
   * The time when the Metricstore was last updated. The value is a UNIX timestamp.
   * 
   * @example
   * 1712023974
   */
  lastModifyTime?: number;
  /**
   * @remarks
   * The maximum number of shards for automatic sharding.
   * 
   * @example
   * 64
   */
  maxSplitShard?: number;
  /**
   * @remarks
   * The type of the Metricstore. Example: prometheus.
   * 
   * @example
   * prometheus
   */
  metricType?: string;
  /**
   * @remarks
   * The specification type of the Metricstore. Example: standard.
   * 
   * @example
   * standard
   */
  mode?: string;
  /**
   * @remarks
   * The name of the Metricstore.
   * 
   * @example
   * my_metric_store
   */
  name?: string;
  /**
   * @remarks
   * The ID of the write processor associated with the Metricstore.
   * 
   * @example
   * ingest-processor-1756802123-953901
   */
  processorId?: string;
  /**
   * @remarks
   * The number of shards.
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
   * The data retention period. Unit: days.
   * 
   * @example
   * 7
   */
  ttl?: number;
  static names(): { [key: string]: string } {
    return {
      appendMeta: 'appendMeta',
      autoSplit: 'autoSplit',
      createTime: 'createTime',
      encryptConf: 'encryptConf',
      hotTtl: 'hot_ttl',
      infrequentAccessTTL: 'infrequentAccessTTL',
      lastModifyTime: 'lastModifyTime',
      maxSplitShard: 'maxSplitShard',
      metricType: 'metricType',
      mode: 'mode',
      name: 'name',
      processorId: 'processorId',
      shardCount: 'shardCount',
      shardingPolicy: 'shardingPolicy',
      ttl: 'ttl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appendMeta: 'boolean',
      autoSplit: 'boolean',
      createTime: 'number',
      encryptConf: GetMetricStoreResponseBodyEncryptConf,
      hotTtl: 'number',
      infrequentAccessTTL: 'number',
      lastModifyTime: 'number',
      maxSplitShard: 'number',
      metricType: 'string',
      mode: 'string',
      name: 'string',
      processorId: 'string',
      shardCount: 'number',
      shardingPolicy: ShardingPolicy,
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

