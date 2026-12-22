// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OfflineFactTableRequest extends $dara.Model {
  /**
   * @remarks
   * 必填，传事实表的 ModelId，可取自 CreateFactTable 或 ListLogicalTables 的 FACT 行。
   * 
   * This parameter is required.
   * 
   * @example
   * 223390
   */
  modelId?: number;
  /**
   * @remarks
   * 选填，下线原因或变更说明。最多 128 个字符，省略时使用空字符串。
   * 
   * @example
   * c21c3ac0a
   */
  offlineComment?: string;
  /**
   * @remarks
   * 必填，操作所在的租户 ID。项目、业务板块及引用的模型必须属于该租户。后续查询和提交使用同一租户。
   * 
   * This parameter is required.
   * 
   * @example
   * 30001011
   */
  opTenantId?: number;
  /**
   * @remarks
   * 选填，实际操作用户的 ID 字符串。操作后查询异步结果时，须保持操作用户一致。
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * 必填，传目标项目的正整数 ID。基础模式操作生产环境，标准模式操作开发环境，无需另传 Env。
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      modelId: 'ModelId',
      offlineComment: 'OfflineComment',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modelId: 'number',
      offlineComment: 'string',
      opTenantId: 'number',
      opUserId: 'string',
      projectId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

