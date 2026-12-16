// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RerunWorkflowInstancesShrinkRequest extends $dara.Model {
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
  filterShrink?: string;
  /**
   * @remarks
   * The list of manual workflow instance IDs to match.
   */
  idsShrink?: string;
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
      filterShrink: 'Filter',
      idsShrink: 'Ids',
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
      filterShrink: 'string',
      idsShrink: 'string',
      name: 'string',
      projectId: 'number',
      startTriggerTime: 'number',
      status: 'string',
      type: 'string',
      workflowId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

