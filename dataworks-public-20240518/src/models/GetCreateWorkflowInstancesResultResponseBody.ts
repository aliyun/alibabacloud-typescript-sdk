// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCreateWorkflowInstancesResultResponseBodyResult extends $dara.Model {
  /**
   * @remarks
   * The reason for the creation failure.
   * 
   * @example
   * Invalid Param xxx
   */
  failureMessage?: string;
  /**
   * @remarks
   * The creation status. Valid values:
   * - Creating: The creation is in progress.
   * - Created: The creation succeeded.
   * - CreateFailure: The creation failed.
   * 
   * @example
   * Created
   */
  status?: string;
  /**
   * @remarks
   * The unified workflow instance IDs. The value of this field is the same for all task instances within a specific business date for a single trigger. This field is returned after the creation succeeds.
   */
  unifiedWorkflowInstanceIds?: number[];
  /**
   * @remarks
   * The IDs of the successfully created workflow instances. You can pass an ID to [GetWorkflowInstance](https://api.aliyun.com/document/dataworks-public/2024-05-18/GetWorkflowInstance) to query the instance details.
   */
  workflowInstanceIds?: number[];
  /**
   * @remarks
   * The IDs of the task instances associated with the workflows. The IDs correspond to the values in `WorkflowInstanceIds` in sequence. This parameter is returned when the creation succeeds.
   */
  workflowTaskInstanceIds?: number[];
  static names(): { [key: string]: string } {
    return {
      failureMessage: 'FailureMessage',
      status: 'Status',
      unifiedWorkflowInstanceIds: 'UnifiedWorkflowInstanceIds',
      workflowInstanceIds: 'WorkflowInstanceIds',
      workflowTaskInstanceIds: 'WorkflowTaskInstanceIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      failureMessage: 'string',
      status: 'string',
      unifiedWorkflowInstanceIds: { 'type': 'array', 'itemType': 'number' },
      workflowInstanceIds: { 'type': 'array', 'itemType': 'number' },
      workflowTaskInstanceIds: { 'type': 'array', 'itemType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.unifiedWorkflowInstanceIds)) {
      $dara.Model.validateArray(this.unifiedWorkflowInstanceIds);
    }
    if(Array.isArray(this.workflowInstanceIds)) {
      $dara.Model.validateArray(this.workflowInstanceIds);
    }
    if(Array.isArray(this.workflowTaskInstanceIds)) {
      $dara.Model.validateArray(this.workflowTaskInstanceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCreateWorkflowInstancesResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID. You can use this ID to locate logs and troubleshoot issues.
   * 
   * @example
   * 22C97E95-F023-56B5-8852-B1A77A17XXXX
   */
  requestId?: string;
  /**
   * @remarks
   * The workflow instance creation results.
   */
  result?: GetCreateWorkflowInstancesResultResponseBodyResult;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      result: 'Result',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      result: GetCreateWorkflowInstancesResultResponseBodyResult,
    };
  }

  validate() {
    if(this.result && typeof (this.result as any).validate === 'function') {
      (this.result as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

