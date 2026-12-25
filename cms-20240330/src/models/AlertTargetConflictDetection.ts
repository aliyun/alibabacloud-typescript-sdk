// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertTargetConflictFailure } from "./AlertTargetConflictFailure";


export class AlertTargetConflictDetection extends $dara.Model {
  /**
   * @remarks
   * ISO 8601 格式，包含时区；检测成功或失败的结束时间，运行中为空。
   */
  completedAt?: string;
  /**
   * @remarks
   * 最近一次检测的不透明标识，不是查询任意历史任务的凭据。
   */
  detectionId?: string;
  /**
   * @remarks
   * 允许同一身份被重复评估，不等于最终去重对象数。
   */
  evaluatedCount?: number;
  /**
   * @remarks
   * 失败时返回安全码和通用说明；不包含 SQL、原始配置、凭证或解析 cause，其他状态可为空。
   * 
   * **if can be null:**
   * true
   */
  failure?: AlertTargetConflictFailure;
  /**
   * @remarks
   * READ_AND_COMPARE：读取与比较；FINALIZE：冻结结果并汇总；PUBLISH：原子发布。排队时可为空。
   */
  phase?: string;
  /**
   * @remarks
   * 进度计数，不是独立对象总量，不用于计算精确百分比。
   */
  processedRows?: number;
  /**
   * @remarks
   * ISO 8601 格式，包含时区；表示持久接纳时间，不表示已开始读取。
   */
  queuedAt?: string;
  /**
   * @remarks
   * ISO 8601 格式，包含时区；读取未完成时为空。
   */
  readCompletedAt?: string;
  /**
   * @remarks
   * ISO 8601 格式，包含时区；不是整户一致性快照时间。
   */
  readStartedAt?: string;
  /**
   * @remarks
   * ISO 8601 格式，包含时区；尚未开始时为空。
   */
  startedAt?: string;
  /**
   * @remarks
   * QUEUED：已持久接纳；RUNNING：检测中；SUCCESS：完整检测并发布成功，不表示无冲突；FAILED：检测失败，上次成功结果保持不变。
   */
  state?: string;
  static names(): { [key: string]: string } {
    return {
      completedAt: 'completedAt',
      detectionId: 'detectionId',
      evaluatedCount: 'evaluatedCount',
      failure: 'failure',
      phase: 'phase',
      processedRows: 'processedRows',
      queuedAt: 'queuedAt',
      readCompletedAt: 'readCompletedAt',
      readStartedAt: 'readStartedAt',
      startedAt: 'startedAt',
      state: 'state',
    };
  }

  static types(): { [key: string]: any } {
    return {
      completedAt: 'string',
      detectionId: 'string',
      evaluatedCount: 'number',
      failure: AlertTargetConflictFailure,
      phase: 'string',
      processedRows: 'number',
      queuedAt: 'string',
      readCompletedAt: 'string',
      readStartedAt: 'string',
      startedAt: 'string',
      state: 'string',
    };
  }

  validate() {
    if(this.failure && typeof (this.failure as any).validate === 'function') {
      (this.failure as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

