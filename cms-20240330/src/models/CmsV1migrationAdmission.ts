// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CmsV1MigrationAdmission extends $dara.Model {
  /**
   * @remarks
   * 对当前目标主账号实时判断的新迁移资格；不替代 RAM、账号归属与 Workspace 校验。
   * 
   * @example
   * false
   */
  newMigrationAllowed?: boolean;
  /**
   * @remarks
   * 规范化策略的摘要，不包含 UID 名单，也不是授权凭据。
   * 
   * @example
   * 03ac8b5b92cb9c2675119d64c31d2520c069647aa9b88979df1bb115472c02b4
   */
  policyRevision?: string;
  /**
   * @remarks
   * CMSV1_MIGRATION_NOT_ADMITTED 表示未放行；CMSV1_MIGRATION_POLICY_UNAVAILABLE 表示策略不可用。历史仍可查询。
   * 
   * @example
   * CMSV1_MIGRATION_NOT_ADMITTED
   */
  reason?: string;
  static names(): { [key: string]: string } {
    return {
      newMigrationAllowed: 'newMigrationAllowed',
      policyRevision: 'policyRevision',
      reason: 'reason',
    };
  }

  static types(): { [key: string]: any } {
    return {
      newMigrationAllowed: 'boolean',
      policyRevision: 'string',
      reason: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

