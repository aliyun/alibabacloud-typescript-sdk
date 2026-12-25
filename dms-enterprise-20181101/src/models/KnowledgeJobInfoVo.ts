// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class KnowledgeJobInfoVO extends $dara.Model {
  /**
   * @remarks
   * The creation time of the task. The format is yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-10-22 10:00:00
   */
  createTime?: string;
  /**
   * @remarks
   * The creator of the task.
   * 
   * @example
   * Sample user
   */
  creator?: string;
  /**
   * @remarks
   * The description of the task provided when the task is created.
   * 
   * @example
   * Inventory the business knowledge of the order database
   */
  description?: string;
  /**
   * @remarks
   * The end time of the task. The format is yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-10-22 10:30:00
   */
  endTime?: string;
  /**
   * @remarks
   * The ID of the knowledge inventory task.
   * 
   * @example
   * 1
   */
  jobId?: number;
  /**
   * @remarks
   * The number of knowledge items inventoried in the task, which is the sum of the counts of all knowledge types.
   * 
   * @example
   * 25
   */
  knowledgeCnt?: number;
  /**
   * @remarks
   * The execution progress of the task, in percentage. It is calculated as the average progress of all subtasks. If there are no subtasks, the value is 0.
   * 
   * @example
   * 100
   */
  progress?: number;
  /**
   * @remarks
   * The task number for display. If the task ID is less than 1000, it is padded to four digits. For example, if the task ID is 1, TASK_0001 is displayed.
   * 
   * @example
   * TASK_0001
   */
  showJobId?: string;
  /**
   * @remarks
   * The status of the knowledge inventory task. Valid values:
   * - INIT: The task is created.
   * - RUNNING: The task is running.
   * - INTERCEPT: The task is interrupted.
   * - FAILED: The task failed.
   * - OVER: The task is terminated.
   * - SUCCESS: The task succeeded.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The supplementary information provided when the task is created.
   * 
   * @example
   * Focus on sorting out the relationship between order and payment data
   */
  supplement?: string;
  /**
   * @remarks
   * The number of tables involved in the task.
   * 
   * @example
   * 10
   */
  tableCnt?: number;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      creator: 'Creator',
      description: 'Description',
      endTime: 'EndTime',
      jobId: 'JobId',
      knowledgeCnt: 'KnowledgeCnt',
      progress: 'Progress',
      showJobId: 'ShowJobId',
      status: 'Status',
      supplement: 'Supplement',
      tableCnt: 'TableCnt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'string',
      creator: 'string',
      description: 'string',
      endTime: 'string',
      jobId: 'number',
      knowledgeCnt: 'number',
      progress: 'number',
      showJobId: 'string',
      status: 'string',
      supplement: 'string',
      tableCnt: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

