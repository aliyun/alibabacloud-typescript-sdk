// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDashboardExecutionResponseBodyError extends $dara.Model {
  /**
   * @remarks
   * The normalized diagnostic error code for the query execution failure. Valid values: `EXECUTION_EXPIRED`, `EXECUTION_CANCELLED`, `CONNECTOR_THROTTLED`, `CONNECTOR_TIMEOUT`, `CONNECTOR_ERROR`, `RESULT_SCHEMA_MISMATCH`, `RESULT_BUDGET_EXCEEDED`, and `EXECUTION_FAILED`.
   * 
   * @example
   * EXECUTION_EXPIRED
   */
  code?: string;
  /**
   * @remarks
   * The human-readable description of the failure cause.
   * 
   * @example
   * Dashboard Result execution deadline exceeded; run again to create a new Result
   */
  message?: string;
  /**
   * @remarks
   * Indicates whether the error is a retryable fault. A value of `true` indicates that the error is retryable. A value of `false` indicates that you must modify the query or configuration.
   * 
   * @example
   * false
   */
  retryable?: boolean;
  /**
   * @remarks
   * The raw error code from the upstream service.
   * 
   * @example
   * CONNECTOR_QUERY_TIMEOUT
   */
  upstreamCode?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      retryable: 'Retryable',
      upstreamCode: 'UpstreamCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      retryable: 'boolean',
      upstreamCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDashboardExecutionResponseBody extends $dara.Model {
  /**
   * @remarks
   * This parameter is returned only when the execution is submitted with `AutoPin=true` (strictly read-only computation). Valid values: `PENDING`, `PINNED`, `SUPERSEDED`, and `FAILED`.
   * 
   * @example
   * PINNED
   */
  autoPinStatus?: string;
  /**
   * @remarks
   * The latest time by which the execution must be completed. The value is a UNIX timestamp in milliseconds. If the execution is not completed within this time limit, the status is `EXPIRED`.
   * 
   * @example
   * 1795140540000
   */
  deadlineAt?: number;
  /**
   * @remarks
   * The error details when the execution fails, is canceled, or times out. This parameter is empty or not returned if no error occurs.
   * 
   * @example
   * {"Code":"EXECUTION_EXPIRED","Message":"Dashboard Result execution deadline exceeded; run again to create a new Result","Retryable":false}
   */
  error?: GetDashboardExecutionResponseBodyError;
  /**
   * @remarks
   * The unique identifier of the query execution.
   * 
   * @example
   * dqe_exampleOpaqueExecutionToken01
   */
  executionId?: string;
  /**
   * @remarks
   * The time when the execution reaches a terminal state. The value is a UNIX timestamp in milliseconds. This parameter is empty or not returned if the execution is not completed.
   * 
   * @example
   * 1795140270000
   */
  finishedAt?: number;
  /**
   * @remarks
   * The time when the execution record was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1795140240000
   */
  gmtCreate?: number;
  /**
   * @remarks
   * The ID of the logical query that corresponds to the execution.
   * 
   * @example
   * q_revenue_daily
   */
  queryId?: string;
  /**
   * @remarks
   * The unique identity of the request. It is used for Tracing Analysis and troubleshooting.
   * 
   * @example
   * 0A1B2C3D-4E5F-6789-ABCD-EF0123456789
   */
  requestId?: string;
  /**
   * @remarks
   * The current execution status. Valid values: `QUEUED`, `RUNNING`, `SUCCEEDED`, `FAILED`, `CANCELLED`, and `EXPIRED`.
   * 
   * @example
   * SUCCEEDED
   */
  status?: string;
  /**
   * @remarks
   * The dashboard version number specified when the execution was submitted.
   * 
   * @example
   * 2
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      autoPinStatus: 'AutoPinStatus',
      deadlineAt: 'DeadlineAt',
      error: 'Error',
      executionId: 'ExecutionId',
      finishedAt: 'FinishedAt',
      gmtCreate: 'GmtCreate',
      queryId: 'QueryId',
      requestId: 'RequestId',
      status: 'Status',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoPinStatus: 'string',
      deadlineAt: 'number',
      error: GetDashboardExecutionResponseBodyError,
      executionId: 'string',
      finishedAt: 'number',
      gmtCreate: 'number',
      queryId: 'string',
      requestId: 'string',
      status: 'string',
      version: 'string',
    };
  }

  validate() {
    if(this.error && typeof (this.error as any).validate === 'function') {
      (this.error as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

