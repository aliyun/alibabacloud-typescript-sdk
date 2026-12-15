// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class KafkaIngestionConfigurationSource extends $dara.Model {
  /**
   * @remarks
   * The bootstrap servers.
   * 
   * This parameter is required.
   * 
   * @example
   * 192.168.1.28:9092
   */
  bootstrapServers?: string;
  /**
   * @remarks
   * The communication protocol.
   * 
   * @example
   * {     "protocol":"SASL_PLAINTEXT",      "sasl":{         "mechanism":"PLAIN",         "username":"用户名",         "password":"密码"     } }
   */
  communication?: string;
  /**
   * @remarks
   * The consumer group.
   * 
   * @example
   * consumer
   */
  consumerGroup?: string;
  /**
   * @remarks
   * The default time source.
   * 
   * @example
   * system,kafka
   */
  defaultTimeSource?: string;
  /**
   * @remarks
   * Specifies whether to enable the log context.
   * 
   * @example
   * true
   */
  enableSlsContext?: boolean;
  /**
   * @remarks
   * Specifies whether to use VPC NAT.
   * 
   * @example
   * true
   */
  enableVpcNat?: boolean;
  /**
   * @remarks
   * The encoding format.
   * 
   * This parameter is required.
   * 
   * @example
   * UTF-8
   */
  encoding?: string;
  /**
   * @remarks
   * The format.
   * 
   * @example
   * {"type": "line"}
   */
  format?: { [key: string]: any };
  /**
   * @remarks
   * The start position.
   * 
   * This parameter is required.
   * 
   * @example
   * earliest,latest
   */
  fromPosition?: string;
  /**
   * @remarks
   * The private domain resolution.
   * 
   * @example
   * {"hostname": "192.168.1.28"}
   */
  nameResolutions?: string;
  /**
   * @remarks
   * Specifies whether to parse array elements.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  parseArray?: boolean;
  /**
   * @remarks
   * The write processor ID.
   * 
   * @example
   * ingest-processor-1756802123-953901
   */
  processorId?: string;
  /**
   * @remarks
   * The security groups.
   * 
   * @example
   * sg-bp1a2b3c4d5e6f7g8h9i
   */
  securityGroups?: string;
  /**
   * @remarks
   * The time field.
   * 
   * @example
   * __time__
   */
  timeField?: string;
  /**
   * @remarks
   * The time field format.
   * 
   * @example
   * epoch
   */
  timeFormat?: string;
  /**
   * @remarks
   * The regular expression for time extraction.
   * 
   * @example
   * \d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}
   */
  timePattern?: string;
  /**
   * @remarks
   * The time zone.
   * 
   * @example
   * +0800
   */
  timeZone?: string;
  /**
   * @remarks
   * The topic list.
   * 
   * This parameter is required.
   * 
   * @example
   * topic1,topic2
   */
  topics?: string;
  /**
   * @remarks
   * The data format.
   * 
   * This parameter is required.
   * 
   * @example
   * text,json
   */
  valueType?: string;
  /**
   * @remarks
   * vpcId
   * 
   * @example
   * vpc-bp178xadwc8rhkdby155r
   */
  vpcId?: string;
  /**
   * @remarks
   * Vswitch Id
   * 
   * @example
   * vsw-bp1a2b3c4d5e6f7g8h9i
   */
  vswitchId?: string;
  static names(): { [key: string]: string } {
    return {
      bootstrapServers: 'bootstrapServers',
      communication: 'communication',
      consumerGroup: 'consumerGroup',
      defaultTimeSource: 'defaultTimeSource',
      enableSlsContext: 'enableSlsContext',
      enableVpcNat: 'enableVpcNat',
      encoding: 'encoding',
      format: 'format',
      fromPosition: 'fromPosition',
      nameResolutions: 'nameResolutions',
      parseArray: 'parseArray',
      processorId: 'processorId',
      securityGroups: 'securityGroups',
      timeField: 'timeField',
      timeFormat: 'timeFormat',
      timePattern: 'timePattern',
      timeZone: 'timeZone',
      topics: 'topics',
      valueType: 'valueType',
      vpcId: 'vpcId',
      vswitchId: 'vswitchId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bootstrapServers: 'string',
      communication: 'string',
      consumerGroup: 'string',
      defaultTimeSource: 'string',
      enableSlsContext: 'boolean',
      enableVpcNat: 'boolean',
      encoding: 'string',
      format: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      fromPosition: 'string',
      nameResolutions: 'string',
      parseArray: 'boolean',
      processorId: 'string',
      securityGroups: 'string',
      timeField: 'string',
      timeFormat: 'string',
      timePattern: 'string',
      timeZone: 'string',
      topics: 'string',
      valueType: 'string',
      vpcId: 'string',
      vswitchId: 'string',
    };
  }

  validate() {
    if(this.format) {
      $dara.Model.validateMap(this.format);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

