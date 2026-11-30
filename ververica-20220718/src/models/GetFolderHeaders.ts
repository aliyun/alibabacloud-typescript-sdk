// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetFolderHeaders extends $dara.Model {
  commonHeaders?: { [key: string]: string };
  /**
   * @remarks
   * The workspace ID. You can view the ID by clicking **More** > **Workspace Details** for the target workspace in the Realtime Compute console, or call the ListEditableNamespace operation to query project workspaces where you have edit permissions. The returned parameter is WorkspaceId.
   * 
   * This parameter is required.
   * 
   * @example
   * a14bda1c4a****
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      commonHeaders: 'commonHeaders',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commonHeaders: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      workspace: 'string',
    };
  }

  validate() {
    if(this.commonHeaders) {
      $dara.Model.validateMap(this.commonHeaders);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

