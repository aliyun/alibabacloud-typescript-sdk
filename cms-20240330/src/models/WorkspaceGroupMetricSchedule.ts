// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class WorkspaceGroupMetricSchedule extends $dara.Model {
  /**
   * @remarks
   * 当前轮次的认领次数。
   */
  attempts?: number;
  /**
   * @remarks
   * 最近一次指标配置或成员完成通知版本。
   */
  desiredVersion?: number;
  /**
   * @remarks
   * 安全的错误分类，不含原始异常。
   */
  errorType?: string;
  /**
   * @remarks
   * UTC ISO 8601 时间；不代表目标发送成功。
   */
  lastRoundFinishedAt?: string;
  /**
   * @remarks
   * UTC ISO 8601 时间；为空表示未安排周期执行。
   */
  nextDueAt?: string;
  /**
   * @remarks
   * 已保存的处理计数，不是精确进度百分比。
   */
  processedCount?: number;
  /**
   * @remarks
   * 当前调度轮次消费的通知版本。
   */
  roundVersion?: number;
  /**
   * @remarks
   * UTC ISO 8601 时间。
   */
  updatedAt?: string;
  static names(): { [key: string]: string } {
    return {
      attempts: 'attempts',
      desiredVersion: 'desiredVersion',
      errorType: 'errorType',
      lastRoundFinishedAt: 'lastRoundFinishedAt',
      nextDueAt: 'nextDueAt',
      processedCount: 'processedCount',
      roundVersion: 'roundVersion',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attempts: 'number',
      desiredVersion: 'number',
      errorType: 'string',
      lastRoundFinishedAt: 'string',
      nextDueAt: 'string',
      processedCount: 'number',
      roundVersion: 'number',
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

