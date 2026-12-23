// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSessionScanTasksResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The analysis type. Valid values:
   * - SEMANTIC: semantic optimization.
   * - CUSTOM_ANALYSIS: custom analysis.
   * 
   * @example
   * CUSTOM_ANALYSIS
   */
  analysisType?: string;
  /**
   * @remarks
   * The task definition ID, which is returned when a task is created or listed. The value is a string representing a positive integer.
   * 
   * @example
   * 1024
   */
  definitionId?: string;
  /**
   * @remarks
   * The execution mode. Valid values:
   * - MANUAL: manual.
   * - SCHEDULED: scheduled.
   * 
   * @example
   * MANUAL
   */
  executionMode?: string;
  /**
   * @remarks
   * The task name. The length is 1 to 30 characters after leading and trailing spaces are removed.
   * 
   * @example
   * Weekly Feedback Analysis
   */
  name?: string;
  /**
   * @remarks
   * The next scheduled execution time. The time is displayed in UTC. This parameter is empty if the scheduled plan is disabled.
   * 
   * @example
   * 2026-12-21T01:00:00Z
   */
  nextRunAt?: string;
  /**
   * @remarks
   * The analysis scenario. Valid values:
   * - GENERAL: general analysis. This is the default value.
   * - FEEDBACK: thumbs-up and thumbs-down analysis.
   * - CREDIT: actual deduction analysis.
   * 
   * @example
   * FEEDBACK
   */
  scenario?: string;
  /**
   * @remarks
   * Indicates whether the scheduled plan is enabled. If disabled, scheduled execution is not triggered.
   * 
   * @example
   * false
   */
  scheduleEnabled?: boolean;
  /**
   * @remarks
   * The time when the configuration was last updated. The time is displayed in UTC.
   * 
   * @example
   * 2026-12-14T01:00:00Z
   */
  updatedAt?: string;
  /**
   * @remarks
   * The current task version. Specify the version number returned by the latest query when you update the task.
   * 
   * @example
   * 1
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      analysisType: 'analysisType',
      definitionId: 'definitionId',
      executionMode: 'executionMode',
      name: 'name',
      nextRunAt: 'nextRunAt',
      scenario: 'scenario',
      scheduleEnabled: 'scheduleEnabled',
      updatedAt: 'updatedAt',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analysisType: 'string',
      definitionId: 'string',
      executionMode: 'string',
      name: 'string',
      nextRunAt: 'string',
      scenario: 'string',
      scheduleEnabled: 'boolean',
      updatedAt: 'string',
      version: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSessionScanTasksResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. A value of 200 indicates success. A backend error code such as ERR.* or InvalidParameter.* indicates failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The list of session scan tasks.
   * 
   * @example
   * [{"definitionId":"1024","name":"Weekly Feedback Analysis","analysisType":"CUSTOM_ANALYSIS","scenario":"FEEDBACK","executionMode":"MANUAL","version":1,"scheduleEnabled":false}]
   */
  items?: ListSessionScanTasksResponseBodyItems[];
  /**
   * @remarks
   * The error message. This parameter is empty if the request is successful.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The request tracking ID.
   * 
   * @example
   * 019FF406-1B10-0065-A97D-2D1920C2A03D
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of records visible based on the current permissions and filter conditions.
   * 
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      items: 'items',
      message: 'message',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      requestId: 'requestId',
      total: 'total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      items: { 'type': 'array', 'itemType': ListSessionScanTasksResponseBodyItems },
      message: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

