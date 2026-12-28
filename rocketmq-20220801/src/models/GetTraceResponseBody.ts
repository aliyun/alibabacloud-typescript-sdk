// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTraceResponseBodyDataBrokerInfoOperations extends $dara.Model {
  /**
   * @remarks
   * The operation time, in the YYYY-MM-DD HH:mm:ss format.
   * 
   * @example
   * 2023-03-22 12:17:08
   */
  operateTime?: string;
  /**
   * @remarks
   * The operation timestamp.
   * 
   * @example
   * 1796634831279
   */
  operateTimestamp?: number;
  /**
   * @remarks
   * The operation type.
   * 
   * @example
   * ADD
   */
  operateType?: string;
  static names(): { [key: string]: string } {
    return {
      operateTime: 'operateTime',
      operateTimestamp: 'operateTimestamp',
      operateType: 'operateType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      operateTime: 'string',
      operateTimestamp: 'number',
      operateType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTraceResponseBodyDataBrokerInfo extends $dara.Model {
  /**
   * @remarks
   * The scheduling status.
   * 
   * @example
   * SUCCESS
   */
  delayStatus?: string;
  /**
   * @remarks
   * The list of operations.
   */
  operations?: GetTraceResponseBodyDataBrokerInfoOperations[];
  /**
   * @remarks
   * The preset delivery time, in the YYYY-MM-DD HH:mm:ss format.
   * 
   * @example
   * 2023-03-22 12:17:08
   */
  presetDelayTime?: string;
  /**
   * @remarks
   * The preset delivery timestamp.
   * 
   * @example
   * 1796634770278
   */
  presetDelayTimestamp?: number;
  /**
   * @remarks
   * The recall result. This field is not empty when a recall record exists.
   * 
   * @example
   * RECALL_OK | RECALL_FAIL
   */
  recallResult?: string;
  static names(): { [key: string]: string } {
    return {
      delayStatus: 'delayStatus',
      operations: 'operations',
      presetDelayTime: 'presetDelayTime',
      presetDelayTimestamp: 'presetDelayTimestamp',
      recallResult: 'recallResult',
    };
  }

  static types(): { [key: string]: any } {
    return {
      delayStatus: 'string',
      operations: { 'type': 'array', 'itemType': GetTraceResponseBodyDataBrokerInfoOperations },
      presetDelayTime: 'string',
      presetDelayTimestamp: 'number',
      recallResult: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.operations)) {
      $dara.Model.validateArray(this.operations);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTraceResponseBodyDataConsumerInfosDeadLetterInfo extends $dara.Model {
  /**
   * @remarks
   * The message ID.
   * 
   * @example
   * 7F000001001F7A4F0F29463F0376047D
   */
  messageId?: string;
  /**
   * @remarks
   * The time when the message was sent to the dead-letter queue, in the YYYY-MM-DD HH:mm:ss format.
   * 
   * @example
   * 2023-03-22 12:17:08
   */
  toDlqTime?: string;
  /**
   * @remarks
   * The timestamp when the message arrived at the dead-letter queue.
   * 
   * @example
   * 1796634949279
   */
  toDlqTimestamp?: number;
  /**
   * @remarks
   * The topic name.
   * 
   * @example
   * Register_Sync
   */
  topicName?: string;
  static names(): { [key: string]: string } {
    return {
      messageId: 'messageId',
      toDlqTime: 'toDlqTime',
      toDlqTimestamp: 'toDlqTimestamp',
      topicName: 'topicName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      messageId: 'string',
      toDlqTime: 'string',
      toDlqTimestamp: 'number',
      topicName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTraceResponseBodyDataConsumerInfosRecordsOperations extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the message is a dead-letter message.
   * 
   * @example
   * true
   */
  deadMessage?: boolean;
  /**
   * @remarks
   * The invisibility duration, in milliseconds.
   * 
   * @example
   * 100
   */
  invisibleTime?: number;
  /**
   * @remarks
   * The operation time, in the YYYY-MM-DD HH:mm:ss format.
   * 
   * @example
   * 2023-03-22 12:17:08
   */
  operateTime?: string;
  /**
   * @remarks
   * The operation timestamp.
   * 
   * @example
   * 1796634892279
   */
  operateTimestamp?: number;
  /**
   * @remarks
   * The operation type.
   * 
   * @example
   * ADD
   */
  operateType?: string;
  static names(): { [key: string]: string } {
    return {
      deadMessage: 'deadMessage',
      invisibleTime: 'invisibleTime',
      operateTime: 'operateTime',
      operateTimestamp: 'operateTimestamp',
      operateType: 'operateType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deadMessage: 'boolean',
      invisibleTime: 'number',
      operateTime: 'string',
      operateTimestamp: 'number',
      operateType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTraceResponseBodyDataConsumerInfosRecords extends $dara.Model {
  /**
   * @remarks
   * The hostname.
   * 
   * @example
   * xx.xx.xx.xx
   */
  clientHost?: string;
  /**
   * @remarks
   * The consumption status.
   * 
   * @example
   * SUCCESS
   */
  consumeStatus?: string;
  /**
   * @remarks
   * Specifies whether ordered consumption is enabled.
   * 
   * @example
   * true
   */
  fifoEnable?: boolean;
  /**
   * @remarks
   * The list of operations.
   */
  operations?: GetTraceResponseBodyDataConsumerInfosRecordsOperations[];
  /**
   * @remarks
   * POP_CK
   * 
   * @example
   * 123
   */
  popCk?: string;
  /**
   * @remarks
   * The consumer name.
   * 
   * @example
   * test
   */
  userName?: string;
  static names(): { [key: string]: string } {
    return {
      clientHost: 'clientHost',
      consumeStatus: 'consumeStatus',
      fifoEnable: 'fifoEnable',
      operations: 'operations',
      popCk: 'popCk',
      userName: 'userName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientHost: 'string',
      consumeStatus: 'string',
      fifoEnable: 'boolean',
      operations: { 'type': 'array', 'itemType': GetTraceResponseBodyDataConsumerInfosRecordsOperations },
      popCk: 'string',
      userName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.operations)) {
      $dara.Model.validateArray(this.operations);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTraceResponseBodyDataConsumerInfos extends $dara.Model {
  /**
   * @remarks
   * The consumption status.
   * 
   * @example
   * SUCCESS
   */
  consumeStatus?: string;
  /**
   * @remarks
   * The consumer group ID.
   * 
   * @example
   * GID_inspector_group
   */
  consumerGroupId?: string;
  /**
   * @remarks
   * The dead-letter information.
   */
  deadLetterInfo?: GetTraceResponseBodyDataConsumerInfosDeadLetterInfo;
  /**
   * @remarks
   * Specifies whether the message is a dead-letter message.
   * 
   * @example
   * true
   */
  deadMessage?: boolean;
  /**
   * @remarks
   * The list of consumption records.
   */
  records?: GetTraceResponseBodyDataConsumerInfosRecords[];
  static names(): { [key: string]: string } {
    return {
      consumeStatus: 'consumeStatus',
      consumerGroupId: 'consumerGroupId',
      deadLetterInfo: 'deadLetterInfo',
      deadMessage: 'deadMessage',
      records: 'records',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consumeStatus: 'string',
      consumerGroupId: 'string',
      deadLetterInfo: GetTraceResponseBodyDataConsumerInfosDeadLetterInfo,
      deadMessage: 'boolean',
      records: { 'type': 'array', 'itemType': GetTraceResponseBodyDataConsumerInfosRecords },
    };
  }

  validate() {
    if(this.deadLetterInfo && typeof (this.deadLetterInfo as any).validate === 'function') {
      (this.deadLetterInfo as any).validate();
    }
    if(Array.isArray(this.records)) {
      $dara.Model.validateArray(this.records);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTraceResponseBodyDataMessageInfo extends $dara.Model {
  /**
   * @remarks
   * The message body.
   * 
   * @example
   * {}
   */
  body?: string;
  /**
   * @remarks
   * The source host of the message.
   * 
   * @example
   * x.x.x.x
   */
  bornHost?: string;
  /**
   * @remarks
   * The time when the message was generated, in the YYYY-MM-DD HH:mm:ss format.
   * 
   * @example
   * 2023-03-22 12:17:08
   * 
   * @deprecated
   */
  bornTime?: string;
  /**
   * @remarks
   * The time when the message was generated.
   * 
   * @example
   * 1794462089974
   */
  bornTimestamp?: number;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * rmq-cn-u0t2ygjq505
   */
  instanceId?: string;
  /**
   * @remarks
   * The lite topic name.
   * 
   * @example
   * abc
   */
  liteTopicName?: string;
  /**
   * @remarks
   * The previous sharding key, which is exclusive to ordered messages.
   * 
   * @example
   * demo-group
   */
  messageGroup?: string;
  /**
   * @remarks
   * The ID of the message.
   * 
   * @example
   * 0A79275A00207A4F0F2916C92F9A0B94
   */
  messageId?: string;
  /**
   * @remarks
   * The message key.
   */
  messageKeys?: string[];
  /**
   * @remarks
   * The list of tags.
   * 
   * @example
   * demo-tag
   */
  messageTag?: string;
  /**
   * @remarks
   * The message type.
   * 
   * @example
   * NORMAL
   */
  messageType?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The log broker host.
   * 
   * @example
   * x.x.x.x
   */
  storeHost?: string;
  /**
   * @remarks
   * The log broker storage time, in the YYYY-MM-DD HH:mm:ss format.
   * 
   * @example
   * 2023-03-22 12:17:08
   * 
   * @deprecated
   */
  storeTime?: string;
  /**
   * @remarks
   * The log broker storage time.
   * 
   * @example
   * 1794462089974
   */
  storeTimestamp?: number;
  /**
   * @remarks
   * The topic name.
   * 
   * @example
   * Topic_normal_inspector
   */
  topicName?: string;
  /**
   * @remarks
   * The transaction ID.
   * 
   * @example
   * c1a5b3n9i2o9a***
   */
  transactionId?: string;
  /**
   * @remarks
   * The user properties.
   */
  userProperties?: { [key: string]: string };
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      bornHost: 'bornHost',
      bornTime: 'bornTime',
      bornTimestamp: 'bornTimestamp',
      instanceId: 'instanceId',
      liteTopicName: 'liteTopicName',
      messageGroup: 'messageGroup',
      messageId: 'messageId',
      messageKeys: 'messageKeys',
      messageTag: 'messageTag',
      messageType: 'messageType',
      regionId: 'regionId',
      storeHost: 'storeHost',
      storeTime: 'storeTime',
      storeTimestamp: 'storeTimestamp',
      topicName: 'topicName',
      transactionId: 'transactionId',
      userProperties: 'userProperties',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
      bornHost: 'string',
      bornTime: 'string',
      bornTimestamp: 'number',
      instanceId: 'string',
      liteTopicName: 'string',
      messageGroup: 'string',
      messageId: 'string',
      messageKeys: { 'type': 'array', 'itemType': 'string' },
      messageTag: 'string',
      messageType: 'string',
      regionId: 'string',
      storeHost: 'string',
      storeTime: 'string',
      storeTimestamp: 'number',
      topicName: 'string',
      transactionId: 'string',
      userProperties: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.messageKeys)) {
      $dara.Model.validateArray(this.messageKeys);
    }
    if(this.userProperties) {
      $dara.Model.validateMap(this.userProperties);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTraceResponseBodyDataProducerInfoRecords extends $dara.Model {
  /**
   * @remarks
   * The arrival time, in the YYYY-MM-DD HH:mm:ss format.
   * 
   * @example
   * 2023-03-22 12:17:08
   */
  arriveTime?: string;
  /**
   * @remarks
   * The timestamp when the message arrived.
   * 
   * @example
   * 1797324922971
   */
  arriveTimestamp?: number;
  /**
   * @remarks
   * The hostname.
   * 
   * @example
   * xx.xx.xx.xx
   */
  clientHost?: string;
  /**
   * @remarks
   * The dead-letter queue message ID.
   * 
   * @example
   * 0A79275A00207A4F0F2916C92F9A0B94
   */
  dlqOriginMessageId?: string;
  /**
   * @remarks
   * The dead-letter queue topic.
   * 
   * @example
   * test_topic
   */
  dlqOriginTopic?: string;
  /**
   * @remarks
   * The message source.
   * 
   * @example
   * CONSOLE
   */
  messageSource?: string;
  /**
   * @remarks
   * The duration taken to send the message.
   * 
   * @example
   * 100
   */
  produceDuration?: number;
  /**
   * @remarks
   * The sending status.
   * 
   * @example
   * SUCCESS
   */
  produceStatus?: string;
  /**
   * @remarks
   * The time when the message was sent, in the YYYY-MM-DD HH:mm:ss format.
   * 
   * @example
   * 2023-03-22 12:17:08
   */
  produceTime?: string;
  /**
   * @remarks
   * The timestamp when the message was sent.
   * 
   * @example
   * 1796634686276
   */
  produceTimestamp?: number;
  /**
   * @remarks
   * The time when the recall request was initiated. This field is not empty when messageSource is set to recall.
   * 
   * @example
   * 2023-03-22 12:17:08
   */
  recallTime?: string;
  /**
   * @remarks
   * The recall timestamp.
   * 
   * @example
   * 1797324955000
   */
  recallTimestamp?: number;
  /**
   * @remarks
   * The producer name.
   * 
   * @example
   * demo-producer
   */
  userName?: string;
  static names(): { [key: string]: string } {
    return {
      arriveTime: 'arriveTime',
      arriveTimestamp: 'arriveTimestamp',
      clientHost: 'clientHost',
      dlqOriginMessageId: 'dlqOriginMessageId',
      dlqOriginTopic: 'dlqOriginTopic',
      messageSource: 'messageSource',
      produceDuration: 'produceDuration',
      produceStatus: 'produceStatus',
      produceTime: 'produceTime',
      produceTimestamp: 'produceTimestamp',
      recallTime: 'recallTime',
      recallTimestamp: 'recallTimestamp',
      userName: 'userName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      arriveTime: 'string',
      arriveTimestamp: 'number',
      clientHost: 'string',
      dlqOriginMessageId: 'string',
      dlqOriginTopic: 'string',
      messageSource: 'string',
      produceDuration: 'number',
      produceStatus: 'string',
      produceTime: 'string',
      produceTimestamp: 'number',
      recallTime: 'string',
      recallTimestamp: 'number',
      userName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTraceResponseBodyDataProducerInfo extends $dara.Model {
  /**
   * @remarks
   * The list of production records.
   */
  records?: GetTraceResponseBodyDataProducerInfoRecords[];
  static names(): { [key: string]: string } {
    return {
      records: 'records',
    };
  }

  static types(): { [key: string]: any } {
    return {
      records: { 'type': 'array', 'itemType': GetTraceResponseBodyDataProducerInfoRecords },
    };
  }

  validate() {
    if(Array.isArray(this.records)) {
      $dara.Model.validateArray(this.records);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTraceResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The broker trace information.
   */
  brokerInfo?: GetTraceResponseBodyDataBrokerInfo;
  /**
   * @remarks
   * The consumer trace information.
   */
  consumerInfos?: GetTraceResponseBodyDataConsumerInfos[];
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * rmq-cn-7e22ody****
   */
  instanceId?: string;
  /**
   * @remarks
   * The message information.
   */
  messageInfo?: GetTraceResponseBodyDataMessageInfo;
  /**
   * @remarks
   * The producer trace information.
   */
  producerInfo?: GetTraceResponseBodyDataProducerInfo;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The topic name.
   * 
   * @example
   * topic_test
   */
  topicName?: string;
  static names(): { [key: string]: string } {
    return {
      brokerInfo: 'brokerInfo',
      consumerInfos: 'consumerInfos',
      instanceId: 'instanceId',
      messageInfo: 'messageInfo',
      producerInfo: 'producerInfo',
      regionId: 'regionId',
      topicName: 'topicName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      brokerInfo: GetTraceResponseBodyDataBrokerInfo,
      consumerInfos: { 'type': 'array', 'itemType': GetTraceResponseBodyDataConsumerInfos },
      instanceId: 'string',
      messageInfo: GetTraceResponseBodyDataMessageInfo,
      producerInfo: GetTraceResponseBodyDataProducerInfo,
      regionId: 'string',
      topicName: 'string',
    };
  }

  validate() {
    if(this.brokerInfo && typeof (this.brokerInfo as any).validate === 'function') {
      (this.brokerInfo as any).validate();
    }
    if(Array.isArray(this.consumerInfos)) {
      $dara.Model.validateArray(this.consumerInfos);
    }
    if(this.messageInfo && typeof (this.messageInfo as any).validate === 'function') {
      (this.messageInfo as any).validate();
    }
    if(this.producerInfo && typeof (this.producerInfo as any).validate === 'function') {
      (this.producerInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTraceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * InvalidConsumerGroupId
   */
  code?: string;
  /**
   * @remarks
   * The returned result.
   */
  data?: GetTraceResponseBodyData;
  /**
   * @remarks
   * The dynamic error code.
   * 
   * @example
   * InstanceId
   */
  dynamicCode?: string;
  /**
   * @remarks
   * The dynamic error message.
   * 
   * @example
   * instanceId
   */
  dynamicMessage?: string;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * The instance cannot be found.
   */
  message?: string;
  /**
   * @remarks
   * The request ID. Each request ID is unique and can be used for troubleshooting and issue resolution.
   * 
   * @example
   * 7779A8FC-1BCD-5A1D-A603-C4A9BD8ADC49
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the execution was successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      dynamicCode: 'dynamicCode',
      dynamicMessage: 'dynamicMessage',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetTraceResponseBodyData,
      dynamicCode: 'string',
      dynamicMessage: 'string',
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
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

