// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsMessageDetailResponseBodyDataPropertyList extends $dara.Model {
  /**
   * @remarks
   * The message attribute. Valid values:
   * 
   * - **TRACE_ON**: Indicates whether a message trace exists.
   * 
   * - **MSG_REGION**: The region ID of the instance that contains the message topic.
   * 
   * - **__MESSAGE_DECODED_TIME**: The time when the message was decoded.
   * 
   * - **__BORNHOST**: The IP address of the producer client.
   * 
   * - **UNIQ_KEY**: The unique identifier of the message. This is the message ID.
   * 
   * For more information, see [Terms](https://help.aliyun.com/document_detail/29533.html).
   * 
   * @example
   * cn-hangzhou
   */
  name?: string;
  /**
   * @remarks
   * The value of the message attribute.
   * 
   * @example
   * MSG_REGION
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OnsMessageDetailResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The message body, which is a Base64-encoded string.
   * 
   * @example
   * aGVsbG8=
   */
  body?: string;
  /**
   * @remarks
   * The cyclic redundancy check (CRC) value of the message body.
   * 
   * @example
   * 907060870
   */
  bodyCRC?: number;
  /**
   * @remarks
   * The content of the message body.
   * 
   * @example
   * hello
   */
  bodyStr?: string;
  /**
   * @remarks
   * The client instance that generated the message.
   * 
   * @example
   * `42.120.**.**`:64646
   */
  bornHost?: string;
  /**
   * @remarks
   * The UNIX timestamp when the message was generated. Unit: milliseconds.
   * 
   * @example
   * 1570761026630
   */
  bornTimestamp?: number;
  /**
   * @remarks
   * The ID of the ApsaraMQ for RocketMQ instance.
   * 
   * @example
   * MQ_INST_184681981******_BXig0x6A
   */
  instanceId?: string;
  /**
   * @remarks
   * The message ID.
   * 
   * @example
   * 1E0578FE110F18B4AAC235C05F2*****
   */
  msgId?: string;
  /**
   * @remarks
   * The list of message attributes.
   */
  propertyList?: OnsMessageDetailResponseBodyDataPropertyList[];
  /**
   * @remarks
   * The number of times the message consumption is retried.
   * 
   * @example
   * 0
   */
  reconsumeTimes?: number;
  /**
   * @remarks
   * The server instance where the message is stored.
   * 
   * @example
   * 11.220.***.***:10911
   */
  storeHost?: string;
  /**
   * @remarks
   * The size of the message. Unit: KB.
   * 
   * @example
   * 2
   */
  storeSize?: number;
  /**
   * @remarks
   * The UNIX timestamp when the message was stored on the server-side. Unit: milliseconds.
   * 
   * @example
   * 1570761026708
   */
  storeTimestamp?: number;
  /**
   * @remarks
   * The topic to which the message belongs.
   * 
   * @example
   * test-mq_topic
   */
  topic?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'Body',
      bodyCRC: 'BodyCRC',
      bodyStr: 'BodyStr',
      bornHost: 'BornHost',
      bornTimestamp: 'BornTimestamp',
      instanceId: 'InstanceId',
      msgId: 'MsgId',
      propertyList: 'PropertyList',
      reconsumeTimes: 'ReconsumeTimes',
      storeHost: 'StoreHost',
      storeSize: 'StoreSize',
      storeTimestamp: 'StoreTimestamp',
      topic: 'Topic',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
      bodyCRC: 'number',
      bodyStr: 'string',
      bornHost: 'string',
      bornTimestamp: 'number',
      instanceId: 'string',
      msgId: 'string',
      propertyList: { 'type': 'array', 'itemType': OnsMessageDetailResponseBodyDataPropertyList },
      reconsumeTimes: 'number',
      storeHost: 'string',
      storeSize: 'number',
      storeTimestamp: 'number',
      topic: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.propertyList)) {
      $dara.Model.validateArray(this.propertyList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OnsMessageDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The query result.
   */
  data?: OnsMessageDetailResponseBodyData;
  /**
   * @remarks
   * A common parameter. The ID of the request. Each request has a unique ID. Use this ID to troubleshoot issues.
   * 
   * @example
   * EAE5BE23-37A1-4354-94D6-E44AE17E****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: OnsMessageDetailResponseBodyData,
      requestId: 'string',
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

