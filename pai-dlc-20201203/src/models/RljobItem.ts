// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { RLJobModelConfig } from "./RljobModelConfig";
import { RLJobSettings } from "./RljobSettings";


export class RLJobItem extends $dara.Model {
  /**
   * @remarks
   * 算法
   * 
   * @example
   * grpo
   */
  algorithm?: string;
  /**
   * @remarks
   * 显示名
   * 
   * @example
   * swebench-lite-grpo-qwen27b
   */
  displayName?: string;
  /**
   * @remarks
   * 创建时间（UTC RFC 3339）
   * 
   * @example
   * 2026-09-08T07:00:00Z
   */
  gmtCreateTime?: string;
  /**
   * @remarks
   * 结束时间（UTC RFC 3339）。与 DLC GetJob 一致：优先使用作业结束时间，缺失时使用停止时间；两者均缺失时不返回。排序使用同一取值规则。
   * 
   * @example
   * 2026-09-08T09:30:00Z
   */
  gmtFinishTime?: string;
  /**
   * @remarks
   * 开始运行时间（UTC RFC 3339）
   * 
   * @example
   * 2026-09-08T07:05:00Z
   */
  gmtRunningTime?: string;
  /**
   * @remarks
   * RLJob ID（必填，恒返回）
   * 
   * @example
   * dlc5yfk7eyg95lac
   */
  jobId?: string;
  /**
   * @remarks
   * 作业类型：Train
   * 
   * @example
   * Train
   */
  jobType?: string;
  /**
   * @remarks
   * 作业关联的模型名称与容器内路径。
   */
  models?: RLJobModelConfig[];
  /**
   * @remarks
   * 原因码；独立字段，不得从 ReasonMessage 文本解析
   * 
   * @example
   * JobStoppedByUser
   */
  reasonCode?: string;
  /**
   * @remarks
   * 原因描述
   * 
   * @example
   * Job is stopped by user.
   */
  reasonMessage?: string;
  /**
   * @remarks
   * 当前作业记录中持久化的作业级资源组/配额 ID，与 DLC GetJob 和 GetRLJob 一致，不是原始请求值。即使执行快照不可读，也从作业记录返回。
   * 
   * @example
   * dlc-quota
   */
  resourceId?: string;
  /**
   * @remarks
   * 采用已支持的 DLC JobSettings 字段子集。列表仅返回 Settings.Tags 中的当前作业标签；完整配置请使用 GetRLJob。
   * 
   * @example
   * {"Tags":{"rls.scene":"code-rl"}}
   */
  settings?: RLJobSettings;
  /**
   * @remarks
   * 作业状态；与 DLC ValidJobStatus 同词表：Creating / Queuing / Running / Stopping / Succeeded / Failed / Stopped
   * 
   * @example
   * Running
   */
  status?: string;
  /**
   * @remarks
   * 子状态，例如 Evaluating / WritingResults / EarlyStopped / Validating / Deleting / Archived
   * 
   * @example
   * Evaluating
   */
  subStatus?: string;
  /**
   * @remarks
   * 作业生效的训练与采样执行模式，ColocateSync 或 DisaggregateAsync。
   * 
   * @example
   * ColocateSync
   */
  trainerMode?: string;
  /**
   * @remarks
   * 提交作业的用户 ID，与 DLC 的 UserId 含义一致。
   * 
   * @example
   * 123456789
   */
  userId?: string;
  /**
   * @remarks
   * 工作空间 ID
   * 
   * @example
   * ws-20210126170216-mtl37ge7gkvdz
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      algorithm: 'Algorithm',
      displayName: 'DisplayName',
      gmtCreateTime: 'GmtCreateTime',
      gmtFinishTime: 'GmtFinishTime',
      gmtRunningTime: 'GmtRunningTime',
      jobId: 'JobId',
      jobType: 'JobType',
      models: 'Models',
      reasonCode: 'ReasonCode',
      reasonMessage: 'ReasonMessage',
      resourceId: 'ResourceId',
      settings: 'Settings',
      status: 'Status',
      subStatus: 'SubStatus',
      trainerMode: 'TrainerMode',
      userId: 'UserId',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      algorithm: 'string',
      displayName: 'string',
      gmtCreateTime: 'string',
      gmtFinishTime: 'string',
      gmtRunningTime: 'string',
      jobId: 'string',
      jobType: 'string',
      models: { 'type': 'array', 'itemType': RLJobModelConfig },
      reasonCode: 'string',
      reasonMessage: 'string',
      resourceId: 'string',
      settings: RLJobSettings,
      status: 'string',
      subStatus: 'string',
      trainerMode: 'string',
      userId: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.models)) {
      $dara.Model.validateArray(this.models);
    }
    if(this.settings && typeof (this.settings as any).validate === 'function') {
      (this.settings as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

