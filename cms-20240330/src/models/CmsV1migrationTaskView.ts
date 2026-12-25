// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CmsV1MigrationTaskView extends $dara.Model {
  /**
   * @remarks
   * 迁移批次 ID。
   * 
   * @example
   * 00112233-4455-4677-8899-aabbccddeeff
   */
  batchId?: string;
  /**
   * @remarks
   * 仅为已有冻结任务提供恢复提示，不代表授权；每次恢复仍重新核验原绑定。SUCCESS 不重试。
   * 
   * @example
   * false
   */
  canRecover?: boolean;
  /**
   * @remarks
   * 任务失败说明。
   * 
   * @example
   * UNSUPPORTED_RESOURCE: source members cannot be translated without loss
   */
  errorMessage?: string;
  /**
   * @remarks
   * 源应用分组名称。
   * 
   * @example
   * order-service
   */
  groupName?: string;
  /**
   * @remarks
   * 目标观测分组 ID。
   * 
   * @example
   * og-0123456789abcdef
   */
  observeGroupId?: string;
  /**
   * @remarks
   * 源云监控 1.0 应用分组 ID。
   * 
   * @example
   * 247675311
   */
  originGroupId?: string;
  /**
   * @remarks
   * 源 1.0 分组是否已持久只读。
   * 
   * @example
   * false
   */
  sourceReadOnly?: boolean;
  /**
   * @remarks
   * 迁移任务状态，PENDING / RUNNING / SUCCESS / SKIPPED / FAILED。
   * 
   * @example
   * FAILED
   */
  status?: string;
  /**
   * @remarks
   * 接管阶段，PENDING / SOURCE_LOCKED / TARGET_CREATED / READ_ONLY / NEEDS_REVIEW。
   * 
   * @example
   * SOURCE_LOCKED
   */
  takeoverStage?: string;
  /**
   * @remarks
   * 目标观测分组名称。
   * 
   * @example
   * order-service
   */
  targetGroupName?: string;
  /**
   * @remarks
   * 迁移任务 ID。
   * 
   * @example
   * 3
   */
  taskId?: number;
  static names(): { [key: string]: string } {
    return {
      batchId: 'batchId',
      canRecover: 'canRecover',
      errorMessage: 'errorMessage',
      groupName: 'groupName',
      observeGroupId: 'observeGroupId',
      originGroupId: 'originGroupId',
      sourceReadOnly: 'sourceReadOnly',
      status: 'status',
      takeoverStage: 'takeoverStage',
      targetGroupName: 'targetGroupName',
      taskId: 'taskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      batchId: 'string',
      canRecover: 'boolean',
      errorMessage: 'string',
      groupName: 'string',
      observeGroupId: 'string',
      originGroupId: 'string',
      sourceReadOnly: 'boolean',
      status: 'string',
      takeoverStage: 'string',
      targetGroupName: 'string',
      taskId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

