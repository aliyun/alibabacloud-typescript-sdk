// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ShardingPolicy } from "./ShardingPolicy";


export class CreateMetricStoreRequestEncryptConfUserCmkInfo extends $dara.Model {
  /**
   * @remarks
   * The ARN of the RAM role.
   * 
   * @example
   * acs:ram::13234:role/logsource
   */
  arn?: string;
  /**
   * @remarks
   * The ID of the customer master key (CMK).
   * 
   * @example
   * f5136b95-2420-ab31-xxxxxxxxx
   */
  cmkKeyId?: string;
  /**
   * @remarks
   * The region where the customer master key (CMK) resides.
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

export class CreateMetricStoreRequestEncryptConf extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable data encryption.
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
   * The bring your own key (BYOK) configuration. If this parameter is not configured, the service key of Simple Log Service is used.
   * 
   * @example
   * {
   * 	"cmkKeyId": "f5136b95-2420-ab31-xxxxxxxxx",
   * 	"arn": "acs:ram::13234:role/logsource",
   * 	"regionId": "cn-hangzhou"
   * }
   */
  userCmkInfo?: CreateMetricStoreRequestEncryptConfUserCmkInfo;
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
      userCmkInfo: CreateMetricStoreRequestEncryptConfUserCmkInfo,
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

export class CreateMetricStoreRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to record public IP addresses. Default value: false.
   * 
   * - true: Records public IP addresses.
   * - false: Does not record public IP addresses.
   * 
   * @example
   * false
   */
  appendMeta?: boolean;
  /**
   * @remarks
   * Specifies whether to enable automatic sharding.
   * 
   * @example
   * true
   */
  autoSplit?: boolean;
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
  encryptConf?: CreateMetricStoreRequestEncryptConf;
  /**
   * @remarks
   * The retention period of data in the hot tier of the Logstore. Unit: days. Minimum value: 7. The value cannot exceed the value of ttl. A value of -1 indicates that all data is stored in the hot tier within the ttl retention period.
   * 
   * When the storage duration of data exceeds the configured retention period of the hot tier, the data is transferred to the infrequent access (IA) tier. For more information, see [Intelligent tiering](https://help.aliyun.com/document_detail/308645.html).
   * 
   * @example
   * 60
   */
  hotTtl?: number;
  /**
   * @remarks
   * The retention period of data in the infrequent access (IA) tier. No minimum retention period is required, but data must be retained for at least 30 days before it is transferred to the archive tier.
   * 
   * @example
   * 30
   */
  infrequentAccessTTL?: number;
  /**
   * @remarks
   * The maximum number of shards for automatic sharding. This parameter takes effect only when autoSplit is set to true.
   * 
   * @example
   * 64
   */
  maxSplitShard?: number;
  /**
   * @remarks
   * The metric type of the Metricstore. Only prometheus is supported. Default value: prometheus.
   * 
   * @example
   * prometheus
   */
  metricType?: string;
  /**
   * @remarks
   * The type of the Metricstore. Only standard is supported. Default value: standard.
   * 
   * @example
   * standard
   */
  mode?: string;
  /**
   * @remarks
   * The name of the Metricstore to create.
   * 
   * This parameter is required.
   * 
   * @example
   * my_metric_store
   */
  name?: string;
  /**
   * @remarks
   * The number of [shards](https://help.aliyun.com/document_detail/28976.html) in the Metricstore.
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
   * The data retention period of the Metricstore. Unit: days.
   * 
   * This parameter is required.
   * 
   * @example
   * 7
   */
  ttl?: number;
  static names(): { [key: string]: string } {
    return {
      appendMeta: 'appendMeta',
      autoSplit: 'autoSplit',
      encryptConf: 'encryptConf',
      hotTtl: 'hot_ttl',
      infrequentAccessTTL: 'infrequentAccessTTL',
      maxSplitShard: 'maxSplitShard',
      metricType: 'metricType',
      mode: 'mode',
      name: 'name',
      shardCount: 'shardCount',
      shardingPolicy: 'shardingPolicy',
      ttl: 'ttl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appendMeta: 'boolean',
      autoSplit: 'boolean',
      encryptConf: CreateMetricStoreRequestEncryptConf,
      hotTtl: 'number',
      infrequentAccessTTL: 'number',
      maxSplitShard: 'number',
      metricType: 'string',
      mode: 'string',
      name: 'string',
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

