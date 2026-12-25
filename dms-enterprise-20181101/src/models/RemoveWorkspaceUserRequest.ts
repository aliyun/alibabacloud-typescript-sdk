// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveWorkspaceUserRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the DMS users.
   * 
   * This parameter is required.
   * 
   * @example
   * 123***
   */
  dmsUserIds?: string;
  /**
   * @remarks
   * The ID of the workspace.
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
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dmsUserIds: 'string',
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

