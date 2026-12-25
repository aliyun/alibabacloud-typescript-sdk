// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CmsV1MigrationCandidate extends $dara.Model {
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
   * 来源分组当前迁移或接管状态。NOT_MIGRATED 表示未迁移，PROCESSING 表示处理中，MIGRATED 表示已完成迁移。历史任务缺少源只读证明时，可通过 rejectionReason 返回 NEEDS_REVIEW。
   * 
   * @example
   * PROCESSING
   */
  migrationStatus?: string;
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
   * 不可选择的原因。
   * 
   * @example
   * NEEDS_REVIEW
   */
  rejectionReason?: string;
  /**
   * @remarks
   * 是否允许选择迁移。
   * 
   * @example
   * false
   */
  selectable?: boolean;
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
   * 来源应用分组类型。custom 为自定义分组，tag 为标签分组，regMgr 为资源组分组。
   * 
   * @example
   * custom
   */
  sourceType?: string;
  /**
   * @remarks
   * 目标观测分组名称。
   * 
   * @example
   * order-service
   */
  targetGroupName?: string;
  static names(): { [key: string]: string } {
    return {
      groupName: 'groupName',
      migrationStatus: 'migrationStatus',
      observeGroupId: 'observeGroupId',
      originGroupId: 'originGroupId',
      rejectionReason: 'rejectionReason',
      selectable: 'selectable',
      sourceReadOnly: 'sourceReadOnly',
      sourceType: 'sourceType',
      targetGroupName: 'targetGroupName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupName: 'string',
      migrationStatus: 'string',
      observeGroupId: 'string',
      originGroupId: 'string',
      rejectionReason: 'string',
      selectable: 'boolean',
      sourceReadOnly: 'boolean',
      sourceType: 'string',
      targetGroupName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

