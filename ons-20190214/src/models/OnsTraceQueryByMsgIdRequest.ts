// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsTraceQueryByMsgIdRequest extends $dara.Model {
  /**
   * @remarks
   * The start timestamp of the query time range. Unit: milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1570852800000
   */
  beginTime?: number;
  /**
   * @remarks
   * The end timestamp of the query time range. Unit: milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1570968000000
   */
  endTime?: number;
  /**
   * @remarks
   * The ID of the instance to which the topic of the message belongs.
   * 
   * @example
   * MQ_INST_111111111111_DOxxxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The ID of the message to query. This is the message ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1E05791C117818B4AAC23B1BB0CE****
   */
  msgId?: string;
  /**
   * @remarks
   * The topic of the message to query.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  topic?: string;
  static names(): { [key: string]: string } {
    return {
      beginTime: 'BeginTime',
      endTime: 'EndTime',
      instanceId: 'InstanceId',
      msgId: 'MsgId',
      topic: 'Topic',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beginTime: 'number',
      endTime: 'number',
      instanceId: 'string',
      msgId: 'string',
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

