// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomPermission extends $dara.Model {
  /**
   * @remarks
   * The ARN of the RAM user or RAM role in the caller\"s account. The format is acs:ram::<accountId>:user/<userName> or acs:ram::<accountId>:role/<roleName>.
   * 
   * @example
   * acs:ram::1234567890123456:user/analyst
   */
  principal?: string;
  /**
   * @remarks
   * The workspace-level permissions granted to the principal. Valid values:
   * - BROWSE_CLEAN_ROOM: Grants read-only access to view the workspace, assets, analysis, and execution records.
   * - EXECUTE_CLEAN_ROOM_TASK: Grants permission to initiate executions, which implicitly includes view permissions.
   * - NONE: Revokes permissions. This value is used only when setting permissions.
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

