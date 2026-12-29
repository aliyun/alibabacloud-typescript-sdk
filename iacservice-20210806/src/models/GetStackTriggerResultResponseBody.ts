// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetStackTriggerResultResponseBodyStackResultDeployments extends $dara.Model {
  /**
   * @remarks
   * The name of the deployment.
   * 
   * @example
   * production
   */
  deploymentName?: string;
  /**
   * @remarks
   * The execution results or failure cause returned by the job.
   * 
   * @example
   * Plan: 1 to add, 0 to change, 0 to destroy.
   */
  jobResult?: string;
  /**
   * @remarks
   * The job status corresponding to the deployment. For example, `Planning` indicates that a plan is being generated, `Planned` indicates that the plan has been generated, and `Applied` indicates that the changes have been applied.
   * 
   * @example
   * Planned
   */
  status?: string;
  /**
   * @remarks
   * The URL used to view the execution details of the deployment.
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      deploymentName: 'deploymentName',
      jobResult: 'jobResult',
      status: 'status',
      url: 'url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deploymentName: 'string',
      jobResult: 'string',
      status: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetStackTriggerResultResponseBodyStackResult extends $dara.Model {
  /**
   * @remarks
   * The list of deployment details for the current stack. This list may be empty if the deployment records have not been generated.
   */
  deployments?: GetStackTriggerResultResponseBodyStackResultDeployments[];
  /**
   * @remarks
   * The error code returned when the execution of the current stack fails. For example, `StackDeployment.NotFound` may be returned if no deployment records are found.
   * 
   * @example
   * StackDeployment.NotFound
   */
  errorCode?: string;
  /**
   * @remarks
   * The description of the execution results for the current stack. If the execution fails, you can troubleshoot the cause by checking the error code and deployment details.
   * 
   * @example
   * Stack execution failed
   */
  message?: string;
  /**
   * @remarks
   * The ID of the stack. You must use the stack ID specified during the trigger operation to query the results.
   * 
   * @example
   * stack-as151av2iacootes2k0****
   */
  stackId?: string;
  /**
   * @remarks
   * The name of the stack.
   * 
   * @example
   * demo-stack
   */
  stackName?: string;
  /**
   * @remarks
   * The execution status of the current stack. For example, `Waiting` indicates that the execution is pending, `Deploying` indicates that the execution is in progress, `Deployed` indicates that the current operation is complete, and `Errored` indicates that the execution failed. `Deployed` may also be returned when a plan is complete. Check the deployment details to determine whether the resource changes have been executed.
   * 
   * @example
   * Deployed
   */
  stackStatus?: string;
  /**
   * @remarks
   * The overall status of the trigger event. For example, `Running` indicates that the event continues to execute, `Success` indicates success, `Errored` indicates that the event failed, and `Canceled` indicates that the event was canceled. This field may not be returned for a historical record.
   * 
   * @example
   * Success
   */
  triggeredStatus?: string;
  static names(): { [key: string]: string } {
    return {
      deployments: 'deployments',
      errorCode: 'errorCode',
      message: 'message',
      stackId: 'stackId',
      stackName: 'stackName',
      stackStatus: 'stackStatus',
      triggeredStatus: 'triggeredStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deployments: { 'type': 'array', 'itemType': GetStackTriggerResultResponseBodyStackResultDeployments },
      errorCode: 'string',
      message: 'string',
      stackId: 'string',
      stackName: 'string',
      stackStatus: 'string',
      triggeredStatus: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.deployments)) {
      $dara.Model.validateArray(this.deployments);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetStackTriggerResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the request, which is used for troubleshooting.
   * 
   * @example
   * B39B62C5-3A20-5AA3-8A1C-DBCFD50C9142
   */
  requestId?: string;
  /**
   * @remarks
   * The execution results of the specified stack in the current trigger operation.
   */
  stackResult?: GetStackTriggerResultResponseBodyStackResult;
  /**
   * @remarks
   * The ID of the trigger operation. This ID is used together with the stack ID to query the execution results.
   * 
   * @example
   * event-as151av2iadc5f6c2k0****
   */
  triggerId?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      stackResult: 'stackResult',
      triggerId: 'triggerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      stackResult: GetStackTriggerResultResponseBodyStackResult,
      triggerId: 'string',
    };
  }

  validate() {
    if(this.stackResult && typeof (this.stackResult as any).validate === 'function') {
      (this.stackResult as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

