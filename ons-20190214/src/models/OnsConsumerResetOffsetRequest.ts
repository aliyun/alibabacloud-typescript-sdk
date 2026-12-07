// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsConsumerResetOffsetRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the consumer group.
   * 
   * This parameter is required.
   * 
   * @example
   * GID_test_consumer_id
   */
  groupId?: string;
  /**
   * @remarks
   * The ID of the instance to which the group ID to be queried belongs.
   * 
   * @example
   * MQ_INST_111111111111_DOxxxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The timestamp to which the consumption offset is reset. This parameter takes effect only when **Type** is set to **1**. Unit: milliseconds.
   * 
   * @example
   * 1591153871000
   */
  resetTimestamp?: number;
  /**
   * @remarks
   * The topic for which the consumption offset is reset.
   * 
   * This parameter is required.
   * 
   * @example
   * test-mq-topic
   */
  topic?: string;
  /**
   * @remarks
   * The message clearing type. Valid values:
   * 
   * - **0**: clears all messages. When the consumer group consumes messages under this topic, it skips all currently accumulated (unconsumed) messages and starts consuming from the latest message sent after this point.
   *  
   *  This clearing method is invalid for messages for which the program returns "reconsumeLater", that is, messages that go through the retry process.
   * - **1**: clears messages to a specified time. Specify a point in time. Only messages sent after this point in time are consumed.
   *  
   *  The start and end times in the optional time range are respectively the production time of the earliest and latest messages stored in the topic. You cannot select a point in time beyond the optional time range.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  type?: number;
  static names(): { [key: string]: string } {
    return {
      groupId: 'GroupId',
      instanceId: 'InstanceId',
      resetTimestamp: 'ResetTimestamp',
      topic: 'Topic',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupId: 'string',
      instanceId: 'string',
      resetTimestamp: 'number',
      topic: 'string',
      type: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

