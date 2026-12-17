// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchEventMigrateInstanceRequestEventInfos extends $dara.Model {
  /**
   * @remarks
   * The data migration policy. Valid values:
   * - abandon: Does not migrate data. This is the default value.
   * - force_transfer: Performs forcible migration of EPS resource.
   * - try_transfer: Attempts to migrate data.
   * 
   * @example
   * abandon
   */
  dataPolicy?: string;
  /**
   * @remarks
   * The event ID.
   * 
   * This parameter is required.
   * 
   * @example
   * e-d71ff150945b9c02eb6ebc0016328468
   */
  eventId?: string;
  /**
   * @remarks
   * The O&M task type. Valid values:
   * - immediate: Executes the task immediately.
   * - scheduled: Executes the task at a scheduled time.
   * 
   * This parameter is required.
   * 
   * @example
   * immediate
   */
  opsType?: string;
  /**
   * @remarks
   * The instance password. This parameter is optional. If you do not specify this parameter, a random password is used. The password must be 8 to 30 characters in length and must contain uppercase letters, lowercase letters, and digits. Note: You cannot specify a password for scheduled execution.
   * 
   * @example
   * AAaa1234
   */
  password?: string;
  /**
   * @remarks
   * The scheduled execution time. The value is a timestamp in milliseconds. This parameter is required when OpsType is set to scheduled. This parameter is deprecated. Use PlanUtcTime instead.
   * 
   * @example
   * 1742452232000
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
   * The resource ID.
   * 
   * This parameter is required.
   * 
   * @example
   * i-55qi8m11rr53c4i964md8a00l
   */
  resourceId?: string;
  static names(): { [key: string]: string } {
    return {
      dataPolicy: 'DataPolicy',
      eventId: 'EventId',
      opsType: 'OpsType',
      password: 'Password',
      planTime: 'PlanTime',
      planUtcTime: 'PlanUtcTime',
      resourceId: 'ResourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataPolicy: 'string',
      eventId: 'string',
      opsType: 'string',
      password: 'string',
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

export class BatchEventMigrateInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The event list.
   */
  eventInfos?: BatchEventMigrateInstanceRequestEventInfos[];
  static names(): { [key: string]: string } {
    return {
      eventInfos: 'EventInfos',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventInfos: { 'type': 'array', 'itemType': BatchEventMigrateInstanceRequestEventInfos },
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

