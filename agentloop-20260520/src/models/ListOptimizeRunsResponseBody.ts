// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListOptimizeRunsResponseBodyOptimizeRuns extends $dara.Model {
  /**
   * @remarks
   * The number of executed attempts.
   * 
   * @example
   * 1
   */
  attemptCount?: number;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2026-08-12T10:00:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The current run stage.
   * 
   * @example
   * attribution
   */
  currentStage?: string;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * InternalError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * The optimize run failed.
   */
  errorMessage?: string;
  /**
   * @remarks
   * The run overview and finite state information. Full result references, frozen outputs, and publish receipts are read by calling GetOptimizeRun.
   * 
   * @example
   * {
   * 	"inputSelection": "trigger-re",
   * 	"inputSelectorHash": "sha256:43cfdbfc0260d11d3491c4987478a1a0e9966dda88*************",
   * 	"sourceTrajectoryScanSkipped": true,
   * 	"featureTriggerTrajectoryCount": 1011,
   * 	"incompleteTriggerTrajectoryCount": 0
   * }
   */
  extra?: { [key: string]: any };
  /**
   * @remarks
   * The completion time.
   * 
   * @example
   * 2026-08-12T10:01:00Z
   */
  finishTime?: string;
  /**
   * @remarks
   * The maximum number of attempts.
   * 
   * @example
   * 3
   */
  maxAttempts?: number;
  /**
   * @remarks
   * The ID of the run instance.
   * 
   * @example
   * or-20260812-0001
   */
  optimizeRunId?: string;
  /**
   * @remarks
   * The name of the optimization task.
   * 
   * @example
   * efficiency-analysis
   */
  optimizeTaskName?: string;
  /**
   * @remarks
   * The current run progress. The fields are defined by the task type.
   * 
   * @example
   * {
   * 	"total": 1469,
   * 	"skipped": 2,
   * 	"processed": 370,
   * 	"succeeded": 368
   * }
   */
  progress?: { [key: string]: any };
  /**
   * @remarks
   * The first start time.
   * 
   * @example
   * 2026-08-12T10:00:01Z
   */
  startTime?: string;
  /**
   * @remarks
   * The run status.
   * 
   * @example
   * Succeeded
   */
  status?: string;
  /**
   * @remarks
   * The number of analysis trajectories.
   * 
   * @example
   * 100
   */
  trajectoryCount?: number;
  /**
   * @remarks
   * The trigger type.
   * 
   * @example
   * Scheduled
   */
  triggerType?: string;
  /**
   * @remarks
   * The snapshot of the task type.
   * 
   * @example
   * EfficiencyAnalysis
   */
  type?: string;
  /**
   * @remarks
   * The end time of the analysis window, in UNIX seconds.
   * 
   * @example
   * 1786432690
   */
  windowEndTime?: number;
  /**
   * @remarks
   * The start time of the analysis window, in UNIX seconds.
   * 
   * @example
   * 1786432688
   */
  windowStartTime?: number;
  static names(): { [key: string]: string } {
    return {
      attemptCount: 'attemptCount',
      createTime: 'createTime',
      currentStage: 'currentStage',
      errorCode: 'errorCode',
      errorMessage: 'errorMessage',
      extra: 'extra',
      finishTime: 'finishTime',
      maxAttempts: 'maxAttempts',
      optimizeRunId: 'optimizeRunId',
      optimizeTaskName: 'optimizeTaskName',
      progress: 'progress',
      startTime: 'startTime',
      status: 'status',
      trajectoryCount: 'trajectoryCount',
      triggerType: 'triggerType',
      type: 'type',
      windowEndTime: 'windowEndTime',
      windowStartTime: 'windowStartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attemptCount: 'number',
      createTime: 'string',
      currentStage: 'string',
      errorCode: 'string',
      errorMessage: 'string',
      extra: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      finishTime: 'string',
      maxAttempts: 'number',
      optimizeRunId: 'string',
      optimizeTaskName: 'string',
      progress: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      startTime: 'string',
      status: 'string',
      trajectoryCount: 'number',
      triggerType: 'string',
      type: 'string',
      windowEndTime: 'number',
      windowStartTime: 'number',
    };
  }

  validate() {
    if(this.extra) {
      $dara.Model.validateMap(this.extra);
    }
    if(this.progress) {
      $dara.Model.validateMap(this.progress);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListOptimizeRunsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The summary content is determined by the task type and is not affected by the filter conditions on the current page. For example, BenchmarkRegression can return the run ID and summary of the most recent valid full backtest.
   * 
   * @example
   * {"latestFullRunId":"or-20261215-0001"}
   */
  extra?: { [key: string]: any };
  /**
   * @remarks
   * The maximum number of entries per page.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next page.
   * 
   * @example
   * MTIzNDU2Nzg5MA==
   */
  nextToken?: string;
  /**
   * @remarks
   * The list of run instances.
   */
  optimizeRuns?: ListOptimizeRunsResponseBodyOptimizeRuns[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9ACFB10A-1B2C-3D4E-5F6G-7H8I9J0K1L2M
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      extra: 'extra',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      optimizeRuns: 'optimizeRuns',
      requestId: 'requestId',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extra: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      maxResults: 'number',
      nextToken: 'string',
      optimizeRuns: { 'type': 'array', 'itemType': ListOptimizeRunsResponseBodyOptimizeRuns },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(this.extra) {
      $dara.Model.validateMap(this.extra);
    }
    if(Array.isArray(this.optimizeRuns)) {
      $dara.Model.validateArray(this.optimizeRuns);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

