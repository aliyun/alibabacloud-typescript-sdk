// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAutoScalingHistoryRequest extends $dara.Model {
  /**
   * @remarks
   * The elastic scaling task type to query. Currently, only **SPEC** is supported, which indicates that only the automatic performance extension history can be queried.
   * 
   * This parameter is required.
   * 
   * @example
   * SPEC
   */
  autoScalingTaskType?: string;
  /**
   * @remarks
   * The end time of the query task. The time is a UNIX timestamp in milliseconds.
   * > The end time must be later than the start time.
   * 
   * This parameter is required.
   * 
   * @example
   * 1676605305796
   */
  endTime?: number;
  /**
   * @remarks
   * The instance ID.
   * 
   * > Currently, only ApsaraDB RDS for MySQL instances are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-2ze8g2am97624****
   */
  instanceId?: string;
  /**
   * @remarks
   * The start time of the query task. The time is a UNIX timestamp in milliseconds.
   * 
   * > The start time cannot be more than 45 days earlier than the current time.
   * 
   * This parameter is required.
   * 
   * @example
   * 1675833788056
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      autoScalingTaskType: 'AutoScalingTaskType',
      endTime: 'EndTime',
      instanceId: 'InstanceId',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoScalingTaskType: 'string',
      endTime: 'number',
      instanceId: 'string',
      startTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

