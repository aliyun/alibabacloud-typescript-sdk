// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPipelineRunsResponseBodyRuns extends $dara.Model {
  /**
   * @remarks
   * The name of the AgentSpace where the run is located.
   * 
   * @example
   * my-agent-space
   */
  agentSpaceName?: string;
  /**
   * @remarks
   * The current number of retries.
   * 
   * @example
   * 0
   */
  attempt?: number;
  /**
   * @remarks
   * The semantic error code.
   * 
   * @example
   * ExpressionEvaluationError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message. When an OSS import fails or partially succeeds, this field may contain a failure summary and up to three examples, including the package root or object path and the cause.
   * 
   * @example
   * Failed to evaluate filter expression in node \"node-1\": column \"score\" does not exist.
   */
  errorMessage?: string;
  /**
   * @remarks
   * The finish time in ISO 8601 UTC format.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mm:ss.SSSZ
   * 
   * @example
   * 2026-01-01T00:00:10.000Z
   */
  finishTime?: string;
  /**
   * @remarks
   * The start time of the data window in UNIX seconds.
   * 
   * @example
   * 1735660800
   */
  fromTime?: number;
  /**
   * @remarks
   * The maximum number of retries.
   * 
   * @example
   * 3
   */
  maxAttempts?: number;
  /**
   * @remarks
   * The next retry time in ISO 8601 UTC format.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mm:ss.SSSZ
   * 
   * @example
   * 2026-01-01T00:01:00.000Z
   */
  nextRetryTime?: string;
  /**
   * @remarks
   * The name of the pipeline.
   * 
   * @example
   * my-pipeline
   */
  pipelineName?: string;
  /**
   * @remarks
   * Run Id
   * 
   * @example
   * run-20260101-0001
   */
  runId?: string;
  /**
   * @remarks
   * The execution start time in ISO 8601 UTC format.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mm:ss.SSSZ
   * 
   * @example
   * 2026-01-01T00:00:01.000Z
   */
  startTime?: string;
  /**
   * @remarks
   * The run statistics, including processedRows (processed rows), processedBytes (processed bytes), outputRows (output rows), outputBytes (output bytes), elapsedMs (elapsed milliseconds), cpuSec (CPU seconds), cpuCores (CPU cores), and tokenCount (consumed tokens).
   * 
   * For OSS import row-level billing, `work_total` (billed), `work_success` (successful), `work_failed` (failed), and `work_skipped` (skipped) are used. Package-level failures are billed separately. `work_failed` can be `0` only when there are package-level failures.
   * 
   * @example
   * {"processedRows":1000,"elapsedMs":2500}
   */
  stats?: { [key: string]: any };
  /**
   * @remarks
   * The run status. Valid values: Pending, Running, Succeeded, Failed, and Cancelled.
   * 
   * @example
   * Succeeded
   */
  status?: string;
  /**
   * @remarks
   * The frozen task version number.
   * 
   * @example
   * 1
   */
  taskVersion?: number;
  /**
   * @remarks
   * The end time of the data window in UNIX seconds.
   * 
   * @example
   * 1735747200
   */
  toTime?: number;
  /**
   * @remarks
   * The total number of input records.
   * 
   * @example
   * 100
   */
  totalCount?: number;
  /**
   * @remarks
   * The trigger time in ISO 8601 UTC format.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mm:ss.SSSZ
   * 
   * @example
   * 2026-01-01T00:00:00.000Z
   */
  triggerTime?: string;
  /**
   * @remarks
   * The trigger type. Valid values: Scheduled, Manual, and RunOnce.
   * 
   * @example
   * Scheduled
   */
  triggerType?: string;
  static names(): { [key: string]: string } {
    return {
      agentSpaceName: 'agentSpaceName',
      attempt: 'attempt',
      errorCode: 'errorCode',
      errorMessage: 'errorMessage',
      finishTime: 'finishTime',
      fromTime: 'fromTime',
      maxAttempts: 'maxAttempts',
      nextRetryTime: 'nextRetryTime',
      pipelineName: 'pipelineName',
      runId: 'runId',
      startTime: 'startTime',
      stats: 'stats',
      status: 'status',
      taskVersion: 'taskVersion',
      toTime: 'toTime',
      totalCount: 'totalCount',
      triggerTime: 'triggerTime',
      triggerType: 'triggerType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentSpaceName: 'string',
      attempt: 'number',
      errorCode: 'string',
      errorMessage: 'string',
      finishTime: 'string',
      fromTime: 'number',
      maxAttempts: 'number',
      nextRetryTime: 'string',
      pipelineName: 'string',
      runId: 'string',
      startTime: 'string',
      stats: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      status: 'string',
      taskVersion: 'number',
      toTime: 'number',
      totalCount: 'number',
      triggerTime: 'string',
      triggerType: 'string',
    };
  }

  validate() {
    if(this.stats) {
      $dara.Model.validateMap(this.stats);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListPipelineRunsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The maximum number of entries per page specified in the request. This is an echoed value.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next page. An empty string indicates that the current page is the last page.
   * 
   * @example
   * MTIzNDU2Nzg5MA==
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID, which is used to locate the request during troubleshooting.
   * 
   * @example
   * 9ACFB10A-1B2C-3D4E-5F6G-7H8I9J0K1L2M
   */
  requestId?: string;
  /**
   * @remarks
   * The list of runs.
   */
  runs?: ListPipelineRunsResponseBodyRuns[];
  /**
   * @remarks
   * The total number of pipeline runs that meet the filter conditions.
   * 
   * @example
   * 100
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      requestId: 'requestId',
      runs: 'runs',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      runs: { 'type': 'array', 'itemType': ListPipelineRunsResponseBodyRuns },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.runs)) {
      $dara.Model.validateArray(this.runs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

