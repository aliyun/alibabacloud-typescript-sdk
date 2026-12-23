// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomCollaboratorSpec extends $dara.Model {
  /**
   * @remarks
   * 被邀请方在 Clean Room 中的唯一别名，匹配 [a-z][a-z0-9_]{0,63}，不能与创建者或其他参与方重复，创建后不可修改。
   * 
   * This parameter is required.
   * 
   * @example
   * partner_b
   */
  alias?: string;
  /**
   * @remarks
   * 被邀请协作方的阿里云主账号 ID，须为正整数，不能与创建者或其他被邀请方重复。
   * 
   * This parameter is required.
   * 
   * @example
   * 9876543210987654
   */
  tenantId?: number;
  static names(): { [key: string]: string } {
    return {
      alias: 'alias',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alias: 'string',
      tenantId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

