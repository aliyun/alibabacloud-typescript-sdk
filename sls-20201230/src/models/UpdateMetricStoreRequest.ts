// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ShardingPolicy } from "./ShardingPolicy";


export class UpdateMetricStoreRequestEncryptConfUserCmkInfo extends $dara.Model {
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
   * The key ID of the customer master key (CMK).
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

export class UpdateMetricStoreRequestEncryptConf extends $dara.Model {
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
   * The Bring Your Own Key (BYOK) configuration. If this parameter is not configured, the service key of Simple Log Service is used.
   * 
   * @example
   * {
   * 		"cmkKeyId": "f5136b95-2420-ab31-xxxxxxxxx",
   * 		"arn": "acs:ram::13234:role/logsource",
   * 		"regionId": "cn-hangzhou"
   * }
   */
  userCmkInfo?: UpdateMetricStoreRequestEncryptConfUserCmkInfo;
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
      userCmkInfo: UpdateMetricStoreRequestEncryptConfUserCmkInfo,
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

export class UpdateMetricStoreRequest extends $dara.Model {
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
  encryptConf?: UpdateMetricStoreRequestEncryptConf;
  /**
   * @remarks
   * Data retention period of data in the hot tier of the Logstore. Unit: days. Valid values: 7 to 3000. The minimum retention period is 7 days. After data retention period of data in the hot tier expires, the data is moved to the infrequent access (IA) tier. For more information, see [Intelligent tiering](https://help.aliyun.com/document_detail/308645.html).
   * 
   * @example
   * 60
   */
  hotTtl?: number;
  /**
   * @remarks
   * The retention period of data in the infrequent access (IA) tier. Unit: days. No minimum retention period is required. Data is moved to the archive tier after it is stored in the IA tier for at least 30 days.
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
   * The type of the Metricstore.
   * 
   * @example
   * standard
   */
  mode?: string;
  /**
   * @remarks
   * The hash write configuration.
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
      encryptConf: 'encryptConf',
      hotTtl: 'hot_ttl',
      infrequentAccessTTL: 'infrequentAccessTTL',
      maxSplitShard: 'maxSplitShard',
      mode: 'mode',
      shardingPolicy: 'shardingPolicy',
      ttl: 'ttl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appendMeta: 'boolean',
      autoSplit: 'boolean',
      encryptConf: UpdateMetricStoreRequestEncryptConf,
      hotTtl: 'number',
      infrequentAccessTTL: 'number',
      maxSplitShard: 'number',
      mode: 'string',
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

