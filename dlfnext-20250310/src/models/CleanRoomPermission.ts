// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomPermission extends $dara.Model {
  /**
   * @remarks
   * 调用方所属账号内的 RAM 用户或 RAM 角色 ARN，格式为 acs:ram::<accountId>:user/<userName> 或 acs:ram::<accountId>:role/<roleName>。
   * 
   * @example
   * acs:ram::1234567890123456:user/analyst
   */
  principal?: string;
  /**
   * @remarks
   * 授予该主体的空间级权限，取值：BROWSE_CLEAN_ROOM（只读查看空间、资产、分析与运行记录）、EXECUTE_CLEAN_ROOM_TASK（可发起运行并隐含查看权限）、NONE（撤销权限，仅在设置权限时使用）。
   * 
   * @example
   * EXECUTE_CLEAN_ROOM_TASK
   */
  privilege?: string;
  static names(): { [key: string]: string } {
    return {
      principal: 'principal',
      privilege: 'privilege',
    };
  }

  static types(): { [key: string]: any } {
    return {
      principal: 'string',
      privilege: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

