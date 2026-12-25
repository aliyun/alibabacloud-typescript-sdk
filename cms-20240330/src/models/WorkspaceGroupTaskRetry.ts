// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class WorkspaceGroupTaskRetry extends $dara.Model {
  /**
   * @remarks
   * true 表示已提前退避时间或已经到期；仍由 worker 正常认领执行。
   */
  accepted?: boolean;
  /**
   * @remarks
   * 数据库记录的 UTC ISO 8601 最早可重试时间。
   */
  retryAt?: string;
  /**
   * @remarks
   * 被安排重试的当前任务 UUID。
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      accepted: 'accepted',
      retryAt: 'retryAt',
      taskId: 'taskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accepted: 'boolean',
      retryAt: 'string',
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

