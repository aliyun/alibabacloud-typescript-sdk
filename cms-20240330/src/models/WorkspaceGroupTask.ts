// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class WorkspaceGroupTask extends $dara.Model {
  /**
   * @remarks
   * 已经认领执行的次数。
   */
  attempts?: number;
  /**
   * @remarks
   * UTC ISO 8601 时间。
   */
  createdAt?: string;
  /**
   * @remarks
   * 安全的错误分类，不包含凭证或原始云端错误。
   */
  errorType?: string;
  /**
   * @remarks
   * PENDING、COMPILING、PUBLISHING、WAITING_ACTIVATION、SCANNING、VERIFYING、MEMBERSHIP_SUCCEEDED 或 SUPERSEDED；排队不表示已打标。
   */
  phase?: string;
  /**
   * @remarks
   * 已保存检查点对应的处理数量；不是精确百分比。
   */
  processedCount?: number;
  /**
   * @remarks
   * UTC ISO 8601 时间；为空表示没有安排延迟重试。
   */
  retryAt?: string;
  /**
   * @remarks
   * 本任务被新版本替代后的任务 UUID。
   */
  supersededBy?: string;
  /**
   * @remarks
   * 本任务期望执行的规则版本。
   */
  targetVersion?: number;
  /**
   * @remarks
   * 持久化任务 UUID。
   */
  taskId?: string;
  /**
   * @remarks
   * UTC ISO 8601 时间。
   */
  updatedAt?: string;
  static names(): { [key: string]: string } {
    return {
      attempts: 'attempts',
      createdAt: 'createdAt',
      errorType: 'errorType',
      phase: 'phase',
      processedCount: 'processedCount',
      retryAt: 'retryAt',
      supersededBy: 'supersededBy',
      targetVersion: 'targetVersion',
      taskId: 'taskId',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attempts: 'number',
      createdAt: 'string',
      errorType: 'string',
      phase: 'string',
      processedCount: 'number',
      retryAt: 'string',
      supersededBy: 'string',
      targetVersion: 'number',
      taskId: 'string',
      updatedAt: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

