// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Task } from "./Task";


export class TaskInstance extends $dara.Model {
  /**
   * @remarks
   * The folder business ID.
   * 
   * @example
   * w-d8********
   */
  bizId?: string;
  /**
   * @remarks
   * The creator UID.
   * 
   * @example
   * 150978934701****
   */
  creator?: number;
  /**
   * @remarks
   * The node run ID.
   * 
   * @example
   * jr-93d98d2f7061****
   */
  fenixRunId?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2024-09-05T02:03:19Z
   */
  gmtCreated?: string;
  /**
   * @remarks
   * The data development node ID.
   * 
   * @example
   * TSK-d87******************
   */
  taskBizId?: string;
  /**
   * @remarks
   * The node details.
   */
  taskInfo?: Task;
  /**
   * @remarks
   * The node instance status.
   * 
   * @example
   * Running
   */
  taskStatus?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * w-d2d82aa09151****
   */
  workspaceBizId?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'bizId',
      creator: 'creator',
      fenixRunId: 'fenixRunId',
      gmtCreated: 'gmtCreated',
      taskBizId: 'taskBizId',
      taskInfo: 'taskInfo',
      taskStatus: 'taskStatus',
      workspaceBizId: 'workspaceBizId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      creator: 'number',
      fenixRunId: 'string',
      gmtCreated: 'string',
      taskBizId: 'string',
      taskInfo: Task,
      taskStatus: 'string',
      workspaceBizId: 'string',
    };
  }

  validate() {
    if(this.taskInfo && typeof (this.taskInfo as any).validate === 'function') {
      (this.taskInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

