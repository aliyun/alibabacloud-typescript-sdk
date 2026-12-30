// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { BatchEditQueueSpec } from "./BatchEditQueueSpec";


export class BatchEditWorkspaceQueuesBody extends $dara.Model {
  /**
   * @remarks
   * 待编辑的队列列表。每个条目独立表达一个队列的绝对目标形态；同一次请求内队列名不允许重复。
   * 
   * This parameter is required.
   */
  queues?: BatchEditQueueSpec[];
  /**
   * @remarks
   * 工作空间id。
   * 
   * This parameter is required.
   * 
   * @example
   * w-1234abcd
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      queues: 'queues',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      queues: { 'type': 'array', 'itemType': BatchEditQueueSpec },
      workspaceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.queues)) {
      $dara.Model.validateArray(this.queues);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

