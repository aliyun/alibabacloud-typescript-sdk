// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsConsumerTimeSpanResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The latest time when the current consumer group consumed messages from the topic.
   * 
   * @example
   * 1570761026400
   */
  consumeTimeStamp?: number;
  /**
   * @remarks
   * The instance ID corresponding to the consumer group ID to query.
   * 
   * @example
   * MQ_INST_111111111111_DOxxxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The production time of the latest message currently stored in the topic.
   * 
   * @example
   * 1570761026804
   */
  maxTimeStamp?: number;
  /**
   * @remarks
   * The production time of the earliest message currently stored in the topic.
   * 
   * @example
   * 1570701231122
   */
  minTimeStamp?: number;
  /**
   * @remarks
   * The topic to query.
   * 
   * @example
   * test-mq_topic
   */
  topic?: string;
  static names(): { [key: string]: string } {
    return {
      consumeTimeStamp: 'ConsumeTimeStamp',
      instanceId: 'InstanceId',
      maxTimeStamp: 'MaxTimeStamp',
      minTimeStamp: 'MinTimeStamp',
      topic: 'Topic',
    };
  }

  static types(): { [key: string]: any } {
    return {
      consumeTimeStamp: 'number',
      instanceId: 'string',
      maxTimeStamp: 'number',
      minTimeStamp: 'number',
      topic: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class OnsConsumerTimeSpanResponseBody extends $dara.Model {
  /**
   * @remarks
   * The query result.
   */
  data?: OnsConsumerTimeSpanResponseBodyData;
  /**
   * @remarks
   * The request ID. This is a common parameter. The ID of each request is unique and can be used to troubleshoot and locate issues.
   * 
   * @example
   * A07E3902-B92E-44A6-B6C5-6AA111111****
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
      data: OnsConsumerTimeSpanResponseBodyData,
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

