// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class WorkspaceGroupMetricTarget extends $dara.Model {
  /**
   * @remarks
   * 当前批次实际发送尝试次数。
   */
  attempts?: number;
  /**
   * @remarks
   * 本目标计划对应的通知版本，可能尚未追上最新版本。
   */
  configurationVersion?: number;
  /**
   * @remarks
   * 安全的错误分类，不返回原始异常或凭证。
   */
  errorType?: string;
  /**
   * @remarks
   * 授权后的 Prometheus 实例 ID。
   */
  instanceId?: string;
  /**
   * @remarks
   * 完整计划所有批次确认后记录的采样时间，不保证查询已可见。
   */
  lastSuccessfulSampleAt?: string;
  /**
   * @remarks
   * UTC ISO 8601 时间；不是重试发送时间。
   */
  observedAt?: string;
  /**
   * @remarks
   * READY、REPLACING、SENDING、UNKNOWN、BLOCKED、IDLE、RETIRED 或 UNRECOGNIZED；IDLE 不表示最新规则已全部输出。
   */
  phase?: string;
  /**
   * @remarks
   * 授权后的 Prometheus 目标地域。
   */
  regionId?: string;
  /**
   * @remarks
   * 是否为已移除目标执行清理。
   */
  retiring?: boolean;
  /**
   * @remarks
   * UTC ISO 8601 时间。
   */
  updatedAt?: string;
  static names(): { [key: string]: string } {
    return {
      attempts: 'attempts',
      configurationVersion: 'configurationVersion',
      errorType: 'errorType',
      instanceId: 'instanceId',
      lastSuccessfulSampleAt: 'lastSuccessfulSampleAt',
      observedAt: 'observedAt',
      phase: 'phase',
      regionId: 'regionId',
      retiring: 'retiring',
      updatedAt: 'updatedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attempts: 'number',
      configurationVersion: 'number',
      errorType: 'string',
      instanceId: 'string',
      lastSuccessfulSampleAt: 'string',
      observedAt: 'string',
      phase: 'string',
      regionId: 'string',
      retiring: 'boolean',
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

