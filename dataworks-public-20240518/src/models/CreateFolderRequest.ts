// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateFolderRequest extends $dara.Model {
  /**
   * @remarks
   * The full path of the folder to be created, separated by forward slashes (`/`). When you create a subfolder under a category directory in a business flow, you can call the `ListFolders` operation of the same version to query existing directories in the same workspace. Use the returned `Data.Folders[].FolderPath` as the parent directory path, and append a forward slash (`/`) and the new folder name. Example: `Business_process/System_Data/MaxCompute/import_layer`.
   * 
   * This parameter is required.
   * 
   * @example
   * Business_process/System_Data/MaxCompute/import_layer
   */
  folderPath?: string;
  /**
   * @remarks
   * The ID of the DataWorks workspace. You can log on to the DataWorks console and go to the Workspace Management page to obtain the workspace ID. You must specify either this parameter or the **ProjectIdentifier** parameter to determine the DataWorks workspace for the API call.
   * 
   * @example
   * 10000
   */
  projectId?: number;
  /**
   * @remarks
   * The name of the DataWorks workspace. You can log on to the DataWorks console and go to the Workspace Management page to obtain the workspace name. You must specify either this parameter or the **ProjectId** parameter to determine the DataWorks workspace for the API call.
   * 
   * @example
   * dw_project
   */
  projectIdentifier?: string;
  static names(): { [key: string]: string } {
    return {
      folderPath: 'FolderPath',
      projectId: 'ProjectId',
      projectIdentifier: 'ProjectIdentifier',
    };
  }

  static types(): { [key: string]: any } {
    return {
      folderPath: 'string',
      projectId: 'number',
      projectIdentifier: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

