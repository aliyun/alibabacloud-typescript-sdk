// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddWorkspaceUserRequest extends $dara.Model {
  /**
   * @remarks
   * The DMS user IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * 123***
   */
  dmsUserIds?: string;
  /**
   * @remarks
   * The role ID. You can obtain this information from the SearchWorkspaceRoles operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 31****
   */
  roleId?: string;
  /**
   * @remarks
   * The role source. You can obtain this information from the SearchWorkspaceRoles operation.
   * 
   * This parameter is required.
   * 
   * @example
   * INNER
   */
  roleSource?: string;
  /**
   * @remarks
   * The name of the workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * 12****
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      dmsUserIds: 'DmsUserIds',
      roleId: 'RoleId',
      roleSource: 'RoleSource',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dmsUserIds: 'string',
      roleId: 'string',
      roleSource: 'string',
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

