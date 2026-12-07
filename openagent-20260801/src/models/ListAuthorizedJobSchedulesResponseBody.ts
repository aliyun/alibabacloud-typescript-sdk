// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAuthorizedJobSchedulesResponseBodyDataJobSchedules extends $dara.Model {
  /**
   * @remarks
   * The ID of the scheduled task. You can pass this ID to ListJobScheduleArtifacts to query the list of artifacts under this task.
   * 
   * This parameter is required.
   * 
   * @example
   * st_0123456789abcdef0123456789abcdef
   */
  jobScheduleId?: string;
  /**
   * @remarks
   * The current name of the scheduled task.
   * 
   * This parameter is required.
   * 
   * @example
   * Daily cloud resource inspection
   */
  jobScheduleName?: string;
  /**
   * @remarks
   * The current scheduling expression of the scheduled task, such as a Cron expression, rate(...), or at(...).
   * 
   * This parameter is required.
   * 
   * @example
   * 0 0 9 * * ?
   */
  scheduleExpression?: string;
  /**
   * @remarks
   * The scheduling type. Valid values: CRON (Cron expression scheduling), RATE (fixed-interval scheduling), and AT (one-time trigger scheduling).
   * 
   * This parameter is required.
   * 
   * @example
   * CRON
   */
  scheduleType?: string;
  /**
   * @remarks
   * The start time when the schedule takes effect, in ISO 8601 format with a time zone. If no start time is configured, null is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-01-01T09:00:00+08:00
   * 
   * **if can be null:**
   * true
   */
  startTime?: string;
  /**
   * @remarks
   * The enablement status of the scheduled task. Valid values:
   * - Enabled: The task is enabled.
   * - Disabled: The task is disabled.
   * Enabled and disabled tasks are returned as long as they have valid artifacts.
   * 
   * This parameter is required.
   * 
   * @example
   * Enabled
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      jobScheduleId: 'jobScheduleId',
      jobScheduleName: 'jobScheduleName',
      scheduleExpression: 'scheduleExpression',
      scheduleType: 'scheduleType',
      startTime: 'startTime',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobScheduleId: 'string',
      jobScheduleName: 'string',
      scheduleExpression: 'string',
      scheduleType: 'string',
      startTime: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAuthorizedJobSchedulesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of scheduled tasks for which you have artifact viewing permissions and that have valid artifacts.
   * 
   * This parameter is required.
   */
  jobSchedules?: ListAuthorizedJobSchedulesResponseBodyDataJobSchedules[];
  /**
   * @remarks
   * The maximum number of entries per page that takes effect for this query.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination cursor for the next page. If the last page is reached or the result is empty, null is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * eyJ2IjoyLCJpZCI6MTIzNDV9
   * 
   * **if can be null:**
   * true
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      jobSchedules: 'jobSchedules',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobSchedules: { 'type': 'array', 'itemType': ListAuthorizedJobSchedulesResponseBodyDataJobSchedules },
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.jobSchedules)) {
      $dara.Model.validateArray(this.jobSchedules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAuthorizedJobSchedulesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The paginated list of scheduled tasks for which you have artifact viewing permissions.
   * 
   * This parameter is required.
   */
  data?: ListAuthorizedJobSchedulesResponseBodyData;
  /**
   * @remarks
   * The business error code. This field is not returned when the request is successful.
   * 
   * @example
   * InvalidParameter
   */
  errorCode?: string;
  /**
   * @remarks
   * The HTTP status code. This field is not returned when the request is successful.
   * 
   * @example
   * 400
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message. This field is not returned when the request is successful.
   * 
   * @example
   * The request parameters are invalid
   */
  message?: string;
  /**
   * @remarks
   * The request ID, which is used to locate and troubleshoot issues.
   * 
   * This parameter is required.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. A value of true indicates success.
   * 
   * This parameter is required.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      httpStatusCode: 'httpStatusCode',
      message: 'message',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListAuthorizedJobSchedulesResponseBodyData,
      errorCode: 'string',
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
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

