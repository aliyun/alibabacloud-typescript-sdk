// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTasksShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The group ID.
   * 
   * @example
   * g-59d8d22e78792ffe3d3eb6154d727
   */
  groupId?: string;
  /**
   * @remarks
   * The keyword used to perform a fuzzy search by task ID or task name.
   * 
   * @example
   * key
   */
  keyword?: string;
  /**
   * @remarks
   * The KMS key ID.
   * 
   * @example
   * 21a90f5d-a469-4ac4-a8ea-f6e1e7470e6f
   */
  kmsKeyId?: string;
  /**
   * @remarks
   * The module ID.
   * 
   * @example
   * mod-1525e992f1b62139d1c437d64ae
   */
  moduleId?: string;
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
   * The number of results to return per page. Default value: 20. Minimum value: 1. Maximum value: 100.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The project ID.
   * 
   * @example
   * p-433aead7560572f8d95b25775c
   */
  projectId?: string;
  /**
   * @remarks
   * The job status. Valid values:
   * - Planning: The job is in the plan execution phase.
   * - Planned: The job has completed the plan execution.
   * - PlannedAndFinished: The job is in the final state because no differences are found after the plan execution.
   * - Applying: The job is in the apply execution phase.
   * - Applied: The job has completed the apply execution.
   * - Errored: The job has encountered an error during execution and entered the final state.
   * 
   * @example
   * Errored
   */
  status?: string;
  /**
   * @remarks
   * The list of task tags.
   */
  tagShrink?: string;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * task-433aead756057fffeaba4828f5195
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      groupId: 'groupId',
      keyword: 'keyword',
      kmsKeyId: 'kmsKeyId',
      moduleId: 'moduleId',
      pageNumber: 'pageNumber',
      pageSize: 'pageSize',
      projectId: 'projectId',
      status: 'status',
      tagShrink: 'tag',
      taskId: 'taskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupId: 'string',
      keyword: 'string',
      kmsKeyId: 'string',
      moduleId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      projectId: 'string',
      status: 'string',
      tagShrink: 'string',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

