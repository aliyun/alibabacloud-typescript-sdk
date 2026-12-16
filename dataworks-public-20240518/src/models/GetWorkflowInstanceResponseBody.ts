// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetWorkflowInstanceResponseBodyWorkflowInstanceTags extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * key1
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * value1
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkflowInstanceResponseBodyWorkflowInstance extends $dara.Model {
  /**
   * @remarks
   * The business date. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1710239005403
   */
  bizDate?: number;
  /**
   * @remarks
   * The time when the workflow instance was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1710239005403
   */
  createTime?: number;
  /**
   * @remarks
   * The account ID of the user who created the workflow instance.
   * 
   * @example
   * 1000
   */
  createUser?: string;
  /**
   * @remarks
   * The project environment. Valid values:
   * - Prod: Production.
   * - Dev: Development.
   * 
   * @example
   * Prod
   */
  envType?: string;
  /**
   * @remarks
   * The time when the workflow instance finished running. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1710239005403
   */
  finishedTime?: number;
  /**
   * @remarks
   * The unique identifier of the workflow instance.
   * 
   * @example
   * 1234
   */
  id?: number;
  /**
   * @remarks
   * The time when the workflow instance was last modified. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1710239005403
   */
  modifyTime?: number;
  /**
   * @remarks
   * The account ID of the user who last modified the workflow instance.
   * 
   * @example
   * 1000
   */
  modifyUser?: string;
  /**
   * @remarks
   * The name.
   * 
   * @example
   * WorkInstance1
   */
  name?: string;
  /**
   * @remarks
   * The account ID of the workflow owner.
   * 
   * @example
   * 1000
   */
  owner?: string;
  /**
   * @remarks
   * The ID of the DataWorks workspace.
   * 
   * @example
   * 100
   */
  projectId?: number;
  /**
   * @remarks
   * The time when the workflow instance started running. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1710239005403
   */
  startedTime?: number;
  /**
   * @remarks
   * The running status of the workflow instance. Valid values:
   * - NotRun: Not run.
   * - Running: Running.
   * - WaitTime: Waiting for the trigger time.
   * - CheckingCondition: Checking branch conditions.
   * - WaitResource: Waiting for resources.
   * - Failure: Failed.
   * - Success: Successful.
   * - Checking: Submitted for data quality check.
   * 
   * @example
   * Success
   */
  status?: string;
  /**
   * @remarks
   * The task tags.
   */
  tags?: GetWorkflowInstanceResponseBodyWorkflowInstanceTags[];
  /**
   * @remarks
   * The type of the workflow instance. Valid values:
   * - Normal: Periodic scheduling.
   * - Manual: Manual task.
   * - SmokeTest: Smoke test.
   * - SupplementData: Data backfill.
   * - ManualWorkflow: Manual workflow.
   * - TriggerWorkflow: Triggered workflow.
   * 
   * @example
   * Normal
   */
  type?: string;
  /**
   * @remarks
   * The unified workflow instance ID. The value of this field is the same for all workflow instances within a specific business date under a single trigger.
   * 
   * @example
   * 1234
   */
  unifiedWorkflowInstanceId?: number;
  /**
   * @remarks
   * The ID of the workflow to which the instance belongs.
   * 
   * @example
   * 1234
   */
  workflowId?: number;
  /**
   * @remarks
   * The workflow parameters.
   * 
   * @example
   * Periodic workflow:
   * key1=value1 key2=value2
   * Manual workflow:
   * {"key1":"value1", "key2": "value2"}
   */
  workflowParameters?: string;
  /**
   * @remarks
   * The task instance ID corresponding to the workflow instance.
   * 
   * @example
   * 1234
   */
  workflowTaskInstanceId?: number;
  static names(): { [key: string]: string } {
    return {
      bizDate: 'BizDate',
      createTime: 'CreateTime',
      createUser: 'CreateUser',
      envType: 'EnvType',
      finishedTime: 'FinishedTime',
      id: 'Id',
      modifyTime: 'ModifyTime',
      modifyUser: 'ModifyUser',
      name: 'Name',
      owner: 'Owner',
      projectId: 'ProjectId',
      startedTime: 'StartedTime',
      status: 'Status',
      tags: 'Tags',
      type: 'Type',
      unifiedWorkflowInstanceId: 'UnifiedWorkflowInstanceId',
      workflowId: 'WorkflowId',
      workflowParameters: 'WorkflowParameters',
      workflowTaskInstanceId: 'WorkflowTaskInstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizDate: 'number',
      createTime: 'number',
      createUser: 'string',
      envType: 'string',
      finishedTime: 'number',
      id: 'number',
      modifyTime: 'number',
      modifyUser: 'string',
      name: 'string',
      owner: 'string',
      projectId: 'number',
      startedTime: 'number',
      status: 'string',
      tags: { 'type': 'array', 'itemType': GetWorkflowInstanceResponseBodyWorkflowInstanceTags },
      type: 'string',
      unifiedWorkflowInstanceId: 'number',
      workflowId: 'number',
      workflowParameters: 'string',
      workflowTaskInstanceId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetWorkflowInstanceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request. You can use the ID to locate logs and troubleshoot issues.
   * 
   * @example
   * 22C97E95-F023-56B5-8852-B1A77A17XXXX
   */
  requestId?: string;
  /**
   * @remarks
   * The details of the workflow instance.
   */
  workflowInstance?: GetWorkflowInstanceResponseBodyWorkflowInstance;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      workflowInstance: 'WorkflowInstance',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      workflowInstance: GetWorkflowInstanceResponseBodyWorkflowInstance,
    };
  }

  validate() {
    if(this.workflowInstance && typeof (this.workflowInstance as any).validate === 'function') {
      (this.workflowInstance as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

