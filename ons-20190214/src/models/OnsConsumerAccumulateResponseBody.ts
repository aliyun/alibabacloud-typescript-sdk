// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsConsumerAccumulateResponseBodyDataDetailInTopicListDetailInTopicDo extends $dara.Model {
  delayTime?: number;
  lastTimestamp?: number;
  topic?: string;
  totalDiff?: number;
  static names(): { [key: string]: string } {
    return {
      delayTime: 'DelayTime',
      lastTimestamp: 'LastTimestamp',
      topic: 'Topic',
      totalDiff: 'TotalDiff',
    };
  }

  static types(): { [key: string]: any } {
    return {
      delayTime: 'number',
      lastTimestamp: 'number',
      topic: 'string',
      totalDiff: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OnsConsumerAccumulateResponseBodyDataDetailInTopicList extends $dara.Model {
  detailInTopicDo?: OnsConsumerAccumulateResponseBodyDataDetailInTopicListDetailInTopicDo[];
  static names(): { [key: string]: string } {
    return {
      detailInTopicDo: 'DetailInTopicDo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      detailInTopicDo: { 'type': 'array', 'itemType': OnsConsumerAccumulateResponseBodyDataDetailInTopicListDetailInTopicDo },
    };
  }

  validate() {
    if(Array.isArray(this.detailInTopicDo)) {
      $dara.Model.validateArray(this.detailInTopicDo);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OnsConsumerAccumulateResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The total transactions per second (TPS) of messages received by the consumer instance group under the group ID.
   * 
   * @example
   * 10
   */
  consumeTps?: number;
  /**
   * @remarks
   * The maximum delay time for message consumption under the group ID. The value is the maximum delay time among all topics to which the group ID subscribes.
   * 
   * Unit: milliseconds.
   * 
   * @example
   * 10000
   */
  delayTime?: number;
  detailInTopicList?: OnsConsumerAccumulateResponseBodyDataDetailInTopicList;
  /**
   * @remarks
   * The production time of the most recently consumed message in the consumer instance group under the group ID.
   * 
   * Unit: UNIX timestamp in milliseconds.
   * 
   * @example
   * 1566231000000
   */
  lastTimestamp?: number;
  /**
   * @remarks
   * Indicates whether a consumer instance is online under the group ID. If at least one consumer instance is online, the group ID is considered online. Valid values:
   * 
   * - **true**: The group ID is online.
   * 
   * - **false**: The group ID is offline.
   * 
   * @example
   * true
   */
  online?: boolean;
  /**
   * @remarks
   * The total number of backlogged messages for all topics to which the group ID subscribes.
   * 
   * @example
   * 100
   */
  totalDiff?: number;
  static names(): { [key: string]: string } {
    return {
      consumeTps: 'ConsumeTps',
      delayTime: 'DelayTime',
      detailInTopicList: 'DetailInTopicList',
      lastTimestamp: 'LastTimestamp',
      online: 'Online',
      totalDiff: 'TotalDiff',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consumeTps: 'number',
      delayTime: 'number',
      detailInTopicList: OnsConsumerAccumulateResponseBodyDataDetailInTopicList,
      lastTimestamp: 'number',
      online: 'boolean',
      totalDiff: 'number',
    };
  }

  validate() {
    if(this.detailInTopicList && typeof (this.detailInTopicList as any).validate === 'function') {
      (this.detailInTopicList as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OnsConsumerAccumulateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The message consumption backlog of the specified consumer.
   */
  data?: OnsConsumerAccumulateResponseBodyData;
  /**
   * @remarks
   * The common parameter. Each request has a unique ID that can be used for troubleshooting and locating issues.
   * 
   * @example
   * CE817BFF-B389-43CD-9419-95011AC9****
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
      data: OnsConsumerAccumulateResponseBodyData,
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

