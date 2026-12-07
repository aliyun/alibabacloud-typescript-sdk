// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OnsDLQMessagePageQueryByGroupIdRequest extends $dara.Model {
  /**
   * @remarks
   * The start timestamp of the query range. Unit: milliseconds.
   * When you retrieve subsequent messages by using **TaskId**, the value of this parameter does not take effect. The start time specified in the first query is used by default.
   * 
   * This parameter is required.
   * 
   * @example
   * 1570723200000
   */
  beginTime?: number;
  /**
   * @remarks
   * The current page number of messages to retrieve. The value starts from 1 and increments. The maximum value is 50. The page number cannot exceed the maximum number of pages when you retrieve messages.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  currentPage?: number;
  /**
   * @remarks
   * The end timestamp of the query range. Unit: milliseconds.
   * When you retrieve subsequent messages by using **TaskId**, the value of this parameter does not take effect. The end time specified in the first query is used by default.
   * 
   * This parameter is required.
   * 
   * @example
   * 1570809600000
   */
  endTime?: number;
  /**
   * @remarks
   * The ID of the consumer group to be queried.
   * 
   * This parameter is required.
   * 
   * @example
   * GID_test_group_id
   */
  groupId?: string;
  /**
   * @remarks
   * The instance ID corresponding to the messages to be queried.
   * 
   * @example
   * MQ_INST_111111111111_DOxxxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The maximum number of messages to display per page during paging. Default value: 20. Minimum value: 5. Maximum value: 50.
   * When you retrieve subsequent messages by using **TaskId**, the settings of this parameter do not take effect. The number of messages per page specified in the first query is used by default.
   * 
   * @example
   * 5
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the query task. This parameter is not required for the first query but is required for retrieving subsequent messages. You can obtain this field from the result of the previous query.
   * 
   * @example
   * 0BC1310300002A9F000021E4D7A48346
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      beginTime: 'BeginTime',
      currentPage: 'CurrentPage',
      endTime: 'EndTime',
      groupId: 'GroupId',
      instanceId: 'InstanceId',
      pageSize: 'PageSize',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beginTime: 'number',
      currentPage: 'number',
      endTime: 'number',
      groupId: 'string',
      instanceId: 'string',
      pageSize: 'number',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

