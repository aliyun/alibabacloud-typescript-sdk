// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RerunWorkflowInstancesRequestFilter extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to rerun the matched instances and all their downstream instances.
   * 
   * @example
   * false
   */
  rerunDownstreamEnabled?: boolean;
  /**
   * @remarks
   * The IDs of the internal tasks in the manual workflow to match.
   */
  taskIds?: number[];
  /**
   * @remarks
   * The running statuses of the internal instances of the manual workflow instance to match.
   */
  taskInstanceStatuses?: string[];
  /**
   * @remarks
   * The name of the internal task in the manual workflow to match.
   * 
   * @example
   * test
   */
  taskName?: string;
  /**
   * @remarks
   * The types of the internal tasks in the manual workflow to match.
   */
  taskTypes?: string[];
  static names(): { [key: string]: string } {
    return {
      rerunDownstreamEnabled: 'RerunDownstreamEnabled',
      taskIds: 'TaskIds',
      taskInstanceStatuses: 'TaskInstanceStatuses',
      taskName: 'TaskName',
      taskTypes: 'TaskTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      rerunDownstreamEnabled: 'boolean',
      taskIds: { 'type': 'array', 'itemType': 'number' },
      taskInstanceStatuses: { 'type': 'array', 'itemType': 'string' },
      taskName: 'string',
      taskTypes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.taskIds)) {
      $dara.Model.validateArray(this.taskIds);
    }
    if(Array.isArray(this.taskInstanceStatuses)) {
      $dara.Model.validateArray(this.taskInstanceStatuses);
    }
    if(Array.isArray(this.taskTypes)) {
      $dara.Model.validateArray(this.taskTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RerunWorkflowInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * The business date of the manual workflow instances to be filtered. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1710239005403
   */
  bizdate?: number;
  /**
   * @remarks
   * The end time of the creation time range used to filter manual workflow instances. This parameter must be used together with StartTriggerTime. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1710239005403
   */
  endTriggerTime?: number;
  /**
   * @remarks
   * The project environment. Valid values:
   * - Prod: production.
   * - Dev: development.
   * 
   * @example
   * Prod
   */
  envType?: string;
  /**
   * @remarks
   * The filter conditions for the internal instances of the manual workflow instance.
   */
  filter?: RerunWorkflowInstancesRequestFilter;
  /**
   * @remarks
   * The list of manual workflow instance IDs to match.
   */
  ids?: number[];
  /**
   * @remarks
   * The name of the manual workflow for fuzzy matching.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The ID of the DataWorks workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * 123
   */
  projectId?: number;
  /**
   * @remarks
   * The start time of the creation time range used to filter manual workflow instances. This parameter must be used together with EndTriggerTime. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1710239005403
   */
  startTriggerTime?: number;
  /**
   * @remarks
   * The running status of the manual workflow instances to match.
   * 
   * @example
   * Failure
   */
  status?: string;
  /**
   * @remarks
   * The type of the workflow instance. Valid values:
   * - ManualWorkflow: manual workflow.
   * 
   * This parameter is required.
   * 
   * @example
   * ManualWorkflow
   */
  type?: string;
  /**
   * @remarks
   * The ID of the workflow.
   * 
   * This parameter is required.
   * 
   * @example
   * 123
   */
  workflowId?: number;
  static names(): { [key: string]: string } {
    return {
      bizdate: 'Bizdate',
      endTriggerTime: 'EndTriggerTime',
      envType: 'EnvType',
      filter: 'Filter',
      ids: 'Ids',
      name: 'Name',
      projectId: 'ProjectId',
      startTriggerTime: 'StartTriggerTime',
      status: 'Status',
      type: 'Type',
      workflowId: 'WorkflowId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizdate: 'number',
      endTriggerTime: 'number',
      envType: 'string',
      filter: RerunWorkflowInstancesRequestFilter,
      ids: { 'type': 'array', 'itemType': 'number' },
      name: 'string',
      projectId: 'number',
      startTriggerTime: 'number',
      status: 'string',
      type: 'string',
      workflowId: 'number',
    };
  }

  validate() {
    if(this.filter && typeof (this.filter as any).validate === 'function') {
      (this.filter as any).validate();
    }
    if(Array.isArray(this.ids)) {
      $dara.Model.validateArray(this.ids);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

