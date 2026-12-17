// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchEventRedeployInstanceRequestEventInfos extends $dara.Model {
  /**
   * @remarks
   * The ID of the system event.
   * 
   * @example
   * e-d71ff150945b9c02eb6ebc0016328468
   */
  eventId?: string;
  /**
   * @remarks
   * The type of the O&M task. Valid values:
   * 
   * - immediate: Executes the task immediately.
   * - scheduled: Executes the task on a schedule.
   * 
   * @example
   * 1742452232000
   */
  opsType?: string;
  /**
   * @remarks
   * The scheduled execution time, which is a timestamp in milliseconds. This parameter is required when OpsType is set to scheduled. This parameter is deprecated. Use PlanUtcTime instead.
   * 
   * @example
   * 1796083200000
   */
  planTime?: number;
  /**
   * @remarks
   * The scheduled execution time in UTC. The format is YYYY-MM-DDThh:mm:ssZ. This parameter is required when OpsType is set to scheduled. If both PlanUtcTime and PlanTime are specified, PlanUtcTime takes precedence.
   * 
   * @example
   * 2026-03-20T15:42:09Z
   */
  planUtcTime?: string;
  /**
   * @remarks
   * The ID of the resource.
   * 
   * @example
   * i-55qi8m11rr53c4i964md8a00l
   */
  resourceId?: string;
  static names(): { [key: string]: string } {
    return {
      eventId: 'EventId',
      opsType: 'OpsType',
      planTime: 'PlanTime',
      planUtcTime: 'PlanUtcTime',
      resourceId: 'ResourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventId: 'string',
      opsType: 'string',
      planTime: 'number',
      planUtcTime: 'string',
      resourceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class BatchEventRedeployInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The list of events.
   */
  eventInfos?: BatchEventRedeployInstanceRequestEventInfos[];
  static names(): { [key: string]: string } {
    return {
      eventInfos: 'EventInfos',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventInfos: { 'type': 'array', 'itemType': BatchEventRedeployInstanceRequestEventInfos },
    };
  }

  validate() {
    if(Array.isArray(this.eventInfos)) {
      $dara.Model.validateArray(this.eventInfos);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

