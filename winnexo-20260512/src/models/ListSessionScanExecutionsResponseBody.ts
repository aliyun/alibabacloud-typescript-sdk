// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSessionScanExecutionsResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The analysis type. Valid values: SEMANTIC for semantic optimization, and CUSTOM_ANALYSIS for custom analysis.
   * 
   * @example
   * CUSTOM_ANALYSIS
   */
  analysisType?: string;
  /**
   * @remarks
   * The time when the record was created. The time is displayed in UTC.
   * 
   * @example
   * 2026-12-14T01:00:00Z
   */
  createdAt?: string;
  /**
   * @remarks
   * The task definition ID, which is returned by the create operation or the task list. The value is a string representing a positive integer.
   * 
   * @example
   * 1024
   */
  definitionId?: string;
  /**
   * @remarks
   * The scheduling and delivery status. This status changes asynchronously after the task is accepted.
   * 
   * @example
   * SUBMITTED
   */
  dispatchStatus?: string;
  /**
   * @remarks
   * The execution end time. The time is displayed in UTC. This parameter is empty if the task has not ended.
   * 
   * @example
   * 2026-12-14T01:01:00Z
   */
  endedAt?: string;
  /**
   * @remarks
   * The execution mode. Valid values: MANUAL for manual execution, and SCHEDULED for scheduled execution.
   * 
   * @example
   * MANUAL
   */
  executionMode?: string;
  /**
   * @remarks
   * The task name. The name must be 1 to 30 characters in length after leading and trailing spaces are removed.
   * 
   * @example
   * Weekly feedback analysis
   */
  name?: string;
  /**
   * @remarks
   * The analysis scenario. Valid values: GENERAL for general analysis (default), FEEDBACK for like and dislike analysis, and CREDIT for actual deduction analysis.
   * 
   * @example
   * FEEDBACK
   */
  scenario?: string;
  /**
   * @remarks
   * The actual start time. The time is displayed in UTC. This parameter is empty if the task has not started.
   * 
   * @example
   * 2026-12-14T01:00:01Z
   */
  startedAt?: string;
  /**
   * @remarks
   * The scan status. Valid values: QUEUED for queued, RUNNING for running, SUCCESS for successful, FAILED for failed, and CANCELLED for canceled.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The execution ID of a scan. This ID is returned by the run operation or the execution record list.
   * 
   * @example
   * SCAN-20261214-0123456789ab
   */
  taskKey?: string;
  /**
   * @remarks
   * The trigger source of the current execution.
   * 
   * @example
   * MANUAL_START
   */
  triggerType?: string;
  /**
   * @remarks
   * The end time of the current scan window, exclusive. The time is displayed in UTC.
   * 
   * @example
   * 2026-12-13T00:00:00Z
   */
  windowEnd?: string;
  /**
   * @remarks
   * The start time of the current scan window, inclusive. The time is displayed in UTC.
   * 
   * @example
   * 2026-12-12T00:00:00Z
   */
  windowStart?: string;
  static names(): { [key: string]: string } {
    return {
      analysisType: 'analysisType',
      createdAt: 'createdAt',
      definitionId: 'definitionId',
      dispatchStatus: 'dispatchStatus',
      endedAt: 'endedAt',
      executionMode: 'executionMode',
      name: 'name',
      scenario: 'scenario',
      startedAt: 'startedAt',
      status: 'status',
      taskKey: 'taskKey',
      triggerType: 'triggerType',
      windowEnd: 'windowEnd',
      windowStart: 'windowStart',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analysisType: 'string',
      createdAt: 'string',
      definitionId: 'string',
      dispatchStatus: 'string',
      endedAt: 'string',
      executionMode: 'string',
      name: 'string',
      scenario: 'string',
      startedAt: 'string',
      status: 'string',
      taskKey: 'string',
      triggerType: 'string',
      windowEnd: 'string',
      windowStart: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSessionScanExecutionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. A value of 200 indicates success. If the request fails, a backend error code such as ERR.* or InvalidParameter.* is returned.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The list of execution records.
   * 
   * @example
   * [{"taskKey":"SCAN-20261214-0123456789ab","name":"Weekly feedback analysis","analysisType":"CUSTOM_ANALYSIS","scenario":"FEEDBACK","status":"SUCCESS"}]
   */
  items?: ListSessionScanExecutionsResponseBodyItems[];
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
   * The total number of records that are visible based on the current permissions and filter conditions.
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
      items: { 'type': 'array', 'itemType': ListSessionScanExecutionsResponseBodyItems },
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

