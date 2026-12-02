// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { JobsStatusDetailValue } from "./JobsStatusDetailValue";


export class ListJobsResponseBodyJobsConfig extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the job is a destroy job.
   * 
   * @example
   * true
   */
  isDestroy?: boolean;
  /**
   * @remarks
   * The template description.
   * 
   * @example
   * moduleDescription
   */
  moduleDescription?: string;
  /**
   * @remarks
   * The template version.
   * 
   * @example
   * v4
   */
  moduleVersion?: string;
  /**
   * @remarks
   * The resource changes.
   * 
   * @example
   * +0 ~0 -0
   */
  resourcesChanged?: string;
  /**
   * @remarks
   * The operation command.
   * 
   * @example
   * destroy
   */
  subCommand?: string;
  static names(): { [key: string]: string } {
    return {
      isDestroy: 'isDestroy',
      moduleDescription: 'moduleDescription',
      moduleVersion: 'moduleVersion',
      resourcesChanged: 'resourcesChanged',
      subCommand: 'subCommand',
    };
  }

  static types(): { [key: string]: any } {
    return {
      isDestroy: 'boolean',
      moduleDescription: 'string',
      moduleVersion: 'string',
      resourcesChanged: 'string',
      subCommand: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListJobsResponseBodyJobs extends $dara.Model {
  /**
   * @remarks
   * The job configuration.
   */
  config?: ListJobsResponseBodyJobsConfig;
  /**
   * @remarks
   * The time when the job was created. The time is displayed in UTC and follows the ISO 8601 standard in the YYYY-MM-DDTHH:mm:ssZ format.
   * 
   * @example
   * 2022-07-05T02:13:43Z
   */
  createTime?: string;
  /**
   * @remarks
   * The job description.
   * 
   * @example
   * plan
   */
  description?: string;
  /**
   * @remarks
   * The execution duration.
   * 
   * @example
   * 300000
   */
  elapsedTime?: number;
  /**
   * @remarks
   * The execution type. Valid values:
   * - Manual: Manual execution. This is the default value.
   * - Auto: Automatic execution.
   * 
   * @example
   * Manual
   */
  executeType?: string;
  /**
   * @remarks
   * Specifies whether the assertion check is passed.
   * 
   * @example
   * true
   */
  isPassAssertCheck?: boolean;
  /**
   * @remarks
   * The job ID.
   * 
   * @example
   * job-433aff9e4dca57b147c
   */
  jobId?: string;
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
   * The status details.
   * 
   * @example
   * {"Planned":{"jobResult":"Plan: 1 to add, 0 to change, 0 to destroy.","timeStamps":"2022-06-13 17:11:34"}}
   */
  statusDetail?: { [key: string]: JobsStatusDetailValue };
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * task-518876866c2c3efb
   */
  taskId?: string;
  /**
   * @remarks
   * The Terraform provider version.
   * 
   * @example
   * 1.240.0
   */
  terraformProviderVersion?: string;
  static names(): { [key: string]: string } {
    return {
      config: 'config',
      createTime: 'createTime',
      description: 'description',
      elapsedTime: 'elapsedTime',
      executeType: 'executeType',
      isPassAssertCheck: 'isPassAssertCheck',
      jobId: 'jobId',
      status: 'status',
      statusDetail: 'statusDetail',
      taskId: 'taskId',
      terraformProviderVersion: 'terraformProviderVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: ListJobsResponseBodyJobsConfig,
      createTime: 'string',
      description: 'string',
      elapsedTime: 'number',
      executeType: 'string',
      isPassAssertCheck: 'boolean',
      jobId: 'string',
      status: 'string',
      statusDetail: { 'type': 'map', 'keyType': 'string', 'valueType': JobsStatusDetailValue },
      taskId: 'string',
      terraformProviderVersion: 'string',
    };
  }

  validate() {
    if(this.config && typeof (this.config as any).validate === 'function') {
      (this.config as any).validate();
    }
    if(this.statusDetail) {
      $dara.Model.validateMap(this.statusDetail);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListJobsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of job information.
   */
  jobs?: ListJobsResponseBodyJobs[];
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
   * The request ID.
   * 
   * @example
   * 882304F9-6DB1-5593-A719-33473D082B9C
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 11
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      jobs: 'jobs',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      requestId: 'requestId',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobs: { 'type': 'array', 'itemType': ListJobsResponseBodyJobs },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.jobs)) {
      $dara.Model.validateArray(this.jobs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

