// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsTraceQueryByMsgKeyRequest extends $dara.Model {
  /**
   * @remarks
   * The beginning of the time range to query. The value is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1570852800000
   */
  beginTime?: number;
  /**
   * @remarks
   * The end of the time range to query. The value is a UNIX timestamp in milliseconds.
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
   * The message key of the message to query.
   * 
   * This parameter is required.
   * 
   * @example
   * ORDERID_100
   */
  msgKey?: string;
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
      msgKey: 'MsgKey',
      topic: 'Topic',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beginTime: 'number',
      endTime: 'number',
      instanceId: 'string',
      msgKey: 'string',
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

