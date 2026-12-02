// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListJobsRequest extends $dara.Model {
  /**
   * @remarks
   * The job type.
   * 
   * @example
   * Default
   */
  jobType?: string;
  /**
   * @remarks
   * The page number. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of results returned per page. Default value: 20. Minimum value: 1. Maximum value: 100.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The job status. Valid values:
   * - Pending: The initial state after the job is created.
   * - PlanQueued: The job is queued and waiting because no workflow is available after creation.
   * - Planning: The resource job is in the Plan execution phase.
   * - ConfigProactiveInProgress: The compliance pre-check is in progress. This requires the compliance pre-check feature to be enabled for the account.
   * - ConfigProactiveSuccess: The compliance pre-check is successful. This requires the compliance pre-check feature to be enabled for the account.
   * - Planned: The resource job has completed the Plan execution.
   * - PlannedAndFinished: No differences are found after the Plan execution is completed. This is a final state.
   * - Confirmed: The resource job is waiting for confirmation after the Plan execution is completed.
   * - ApplyQueued: The job is queued and waiting because no workflow is available during execution.
   * - Applying: The resource job is in the Apply execution phase.
   * - Applied: The resource job has completed the Apply execution. This is a final state.
   * - Errored: An error occurred during job execution. This is a final state.
   * - Canceled: The job execution is canceled. This is a final state.
   * - Discarded: The plan of the resource job is discarded. This is a final state.
   * - ConfigProactiveFailure: The compliance pre-check fails. This requires the compliance pre-check feature to be enabled for the account.
   * 
   * @example
   * Errored
   */
  status?: string;
  /**
   * @remarks
   * The task type. Valid values:
   * - Task: Regular task. This is the default value.
   * - SceneTestingTask: Scenario-based testing task.
   * 
   * @example
   * SceneTestingTask
   */
  taskType?: string;
  static names(): { [key: string]: string } {
    return {
      jobType: 'jobType',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      status: 'status',
      taskType: 'taskType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobType: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      status: 'string',
      taskType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

