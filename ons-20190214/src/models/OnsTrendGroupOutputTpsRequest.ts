// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsTrendGroupOutputTpsRequest extends $dara.Model {
  /**
   * @remarks
   * The beginning of the time range to query. This value is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1570852800000
   */
  beginTime?: number;
  /**
   * @remarks
   * The end of the time range to query. This value is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1570868400000
   */
  endTime?: number;
  /**
   * @remarks
   * The ID of the group to query.
   * 
   * This parameter is required.
   * 
   * @example
   * GID_test
   */
  groupId?: string;
  /**
   * @remarks
   * The ID of the instance to which the group belongs.
   * 
   * @example
   * MQ_INST_111111111111_DOxxxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The sampling period. Unit: minutes. Valid values: 1, 5, and 10.
   * 
   * @example
   * 10
   */
  period?: number;
  /**
   * @remarks
   * The name of the topic to query.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  topic?: string;
  /**
   * @remarks
   * The type of information to query. Valid values:
   * 
   * - **0**: The statistical curve of the total number of consumed messages.
   * 
   * - **1**: The statistical curve of the TPS for message consumption.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  type?: number;
  static names(): { [key: string]: string } {
    return {
      beginTime: 'BeginTime',
      endTime: 'EndTime',
      groupId: 'GroupId',
      instanceId: 'InstanceId',
      period: 'Period',
      topic: 'Topic',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beginTime: 'number',
      endTime: 'number',
      groupId: 'string',
      instanceId: 'string',
      period: 'number',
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

