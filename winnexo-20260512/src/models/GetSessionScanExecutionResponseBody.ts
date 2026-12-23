// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSessionScanExecutionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The analysis type. Valid values: SEMANTIC (semantic optimization) and CUSTOM_ANALYSIS (custom analysis).
   * 
   * @example
   * CUSTOM_ANALYSIS
   */
  analysisType?: string;
  /**
   * @remarks
   * The identifier of the reason why the operation cannot be executed. This parameter is empty if the operation can be executed.
   * 
   * @example
   * ANALYSIS_RESULT_NOT_READY
   */
  blockedReason?: string;
  /**
   * @remarks
   * Specifies whether the current execution allows a new round of follow-up questions. This value is always false for semantic optimization.
   * 
   * @example
   * true
   */
  canContinue?: boolean;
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
   * The count unit. Valid values: TURN (Q&A turn) and CONVERSATION (conversation).
   * 
   * @example
   * TURN
   */
  countUnit?: string;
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
   * The task definition ID, which is returned by the create operation or the task list. The value is a positive integer in text format.
   * 
   * @example
   * 1024
   */
  definitionId?: string;
  /**
   * @remarks
   * The task definition version used for the current execution.
   * 
   * @example
   * 1
   */
  definitionVersion?: number;
  /**
   * @remarks
   * The scheduling and delivery status. The status changes asynchronously after the request is accepted.
   * 
   * @example
   * SUBMITTED
   */
  dispatchStatus?: string;
  /**
   * @remarks
   * The execution end time. The time is displayed in UTC. This parameter is empty if the execution has not ended.
   * 
   * @example
   * 2026-12-14T01:01:00Z
   */
  endedAt?: string;
  /**
   * @remarks
   * The execution mode. Valid values: MANUAL (manual) and SCHEDULED (scheduled).
   * 
   * @example
   * MANUAL
   */
  executionMode?: string;
  /**
   * @remarks
   * The public failure reason. This parameter is empty if the execution is successful.
   * 
   * @example
   * Analysis materials are unavailable
   */
  failureReason?: string;
  /**
   * @remarks
   * The error description. This parameter is empty if the request is successful.
   * 
   * @example
   * success
   */
  message?: string;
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
   * The current processing phase of the scan.
   * 
   * @example
   * ANALYSIS
   */
  progressPhase?: string;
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
   * The artifact type. Valid values: NONE (no artifact), SEMANTIC_SUGGESTIONS (suggestions), and ANALYSIS_CONVERSATION (analysis conversation).
   * 
   * @example
   * ANALYSIS_CONVERSATION
   */
  resultType?: string;
  /**
   * @remarks
   * The description of the scan coverage and skipped records.
   * 
   * @example
   * Skipped 1 unassociated Q&A turn
   */
  scanNotice?: string;
  /**
   * @remarks
   * The number of scanned records. For the unit, see countUnit.
   * 
   * @example
   * 20
   */
  scannedCount?: number;
  /**
   * @remarks
   * The analysis scenario. Valid values: GENERAL (general analysis, default), FEEDBACK (upvote and downvote analysis), and CREDIT (actual deduction analysis).
   * 
   * @example
   * FEEDBACK
   */
  scenario?: string;
  /**
   * @remarks
   * The actual start time. The time is displayed in UTC. This parameter is empty if the execution has not started.
   * 
   * @example
   * 2026-12-14T01:00:01Z
   */
  startedAt?: string;
  /**
   * @remarks
   * The scan status. Valid values: QUEUED (queued), RUNNING (running), SUCCESS (successful), FAILED (failed), and CANCELLED (canceled).
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The execution ID of a scan, which is returned by the run operation or the execution record list.
   * 
   * @example
   * SCAN-20261214-0123456789ab
   */
  taskKey?: string;
  /**
   * @remarks
   * The target number of records for the current scan. This parameter is empty if the number is unknown.
   * 
   * @example
   * 20
   */
  totalCount?: number;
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
      blockedReason: 'blockedReason',
      canContinue: 'canContinue',
      code: 'code',
      countUnit: 'countUnit',
      createdAt: 'createdAt',
      definitionId: 'definitionId',
      definitionVersion: 'definitionVersion',
      dispatchStatus: 'dispatchStatus',
      endedAt: 'endedAt',
      executionMode: 'executionMode',
      failureReason: 'failureReason',
      message: 'message',
      name: 'name',
      progressPhase: 'progressPhase',
      requestId: 'requestId',
      resultType: 'resultType',
      scanNotice: 'scanNotice',
      scannedCount: 'scannedCount',
      scenario: 'scenario',
      startedAt: 'startedAt',
      status: 'status',
      taskKey: 'taskKey',
      totalCount: 'totalCount',
      triggerType: 'triggerType',
      windowEnd: 'windowEnd',
      windowStart: 'windowStart',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analysisType: 'string',
      blockedReason: 'string',
      canContinue: 'boolean',
      code: 'string',
      countUnit: 'string',
      createdAt: 'string',
      definitionId: 'string',
      definitionVersion: 'number',
      dispatchStatus: 'string',
      endedAt: 'string',
      executionMode: 'string',
      failureReason: 'string',
      message: 'string',
      name: 'string',
      progressPhase: 'string',
      requestId: 'string',
      resultType: 'string',
      scanNotice: 'string',
      scannedCount: 'number',
      scenario: 'string',
      startedAt: 'string',
      status: 'string',
      taskKey: 'string',
      totalCount: 'number',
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

