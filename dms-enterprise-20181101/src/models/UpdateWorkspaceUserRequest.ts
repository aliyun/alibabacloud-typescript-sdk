// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateWorkspaceUserRequest extends $dara.Model {
  /**
   * @remarks
   * The DMS user ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 123***
   */
  dmsUserId?: string;
  /**
   * @remarks
   * The IDs of multiple workspace roles, separated by commas. If this parameter is specified, it takes precedence.
   * >Notice: roleId and roleIds cannot both be empty.</notice>
   * 
   * This parameter is required.
   * 
   * @example
   * 11,12
   */
  roleIds?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 12****
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      dmsUserId: 'DmsUserId',
      roleIds: 'RoleIds',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dmsUserId: 'string',
      roleIds: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

