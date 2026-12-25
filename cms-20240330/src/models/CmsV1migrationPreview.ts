// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CmsV1MigrationCheck } from "./CmsV1migrationCheck";


export class CmsV1MigrationPreview extends $dara.Model {
  /**
   * @remarks
   * 名称和资源支持等分项检查结果。
   */
  checks?: CmsV1MigrationCheck[];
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
   * 是否通过预检。
   * 
   * @example
   * false
   */
  migratable?: boolean;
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
   * 预检失败原因。
   * 
   * @example
   * NAME_INVALID
   */
  reason?: string;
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
      checks: 'checks',
      groupName: 'groupName',
      migratable: 'migratable',
      observeGroupId: 'observeGroupId',
      originGroupId: 'originGroupId',
      reason: 'reason',
      sourceReadOnly: 'sourceReadOnly',
      sourceType: 'sourceType',
      targetGroupName: 'targetGroupName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checks: { 'type': 'array', 'itemType': CmsV1MigrationCheck },
      groupName: 'string',
      migratable: 'boolean',
      observeGroupId: 'string',
      originGroupId: 'string',
      reason: 'string',
      sourceReadOnly: 'boolean',
      sourceType: 'string',
      targetGroupName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.checks)) {
      $dara.Model.validateArray(this.checks);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

