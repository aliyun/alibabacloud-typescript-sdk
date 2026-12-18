// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExecuteDashboardQueriesResponseBodyExecutions extends $dara.Model {
  /**
   * @remarks
   * The query execution ID generated or reused for this submission. It is used to query the progress, read the results, or cancel the execution.
   * 
   * @example
   * dqe_exampleOpaqueExecutionToken01
   */
  executionId?: string;
  /**
   * @remarks
   * The target logical query ID.
   * 
   * @example
   * q_revenue_daily
   */
  queryId?: string;
  /**
   * @remarks
   * The status of the submission receipt. Valid values: `QUEUED` (queued for execution) and `REUSED` (reuses an existing successful result, no waiting required).
   * 
   * @example
   * QUEUED
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      executionId: 'ExecutionId',
      queryId: 'QueryId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      executionId: 'string',
      queryId: 'string',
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

export class ExecuteDashboardQueriesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of execution receipts corresponding to each target query.
   * 
   * @example
   * [{"QueryId":"q_revenue_daily","ExecutionId":"dqe_exampleOpaqueExecutionToken01","Status":"QUEUED"}]
   */
  executions?: ExecuteDashboardQueriesResponseBodyExecutions[];
  /**
   * @remarks
   * The unique identity of the request. It is used for Tracing Analysis and troubleshooting.
   * 
   * @example
   * 0A1B2C3D-4E5F-6789-ABCD-EF0123456789
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      executions: 'Executions',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      executions: { 'type': 'array', 'itemType': ExecuteDashboardQueriesResponseBodyExecutions },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.executions)) {
      $dara.Model.validateArray(this.executions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

