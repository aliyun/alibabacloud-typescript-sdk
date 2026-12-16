// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListFoldersRequest extends $dara.Model {
  /**
   * @remarks
   * The number of the page to return.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page. Default value: 10. Maximum value: 100.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The path of the parent folder.
   * 
   * This parameter is required.
   * 
   * @example
   * Business_process/my_first_business_process/MaxCompute
   */
  parentFolderPath?: string;
  /**
   * @remarks
   * The ID of the DataWorks workspace. You can obtain the ID from the workspace configuration in the DataWorks console. You must specify at least `ProjectId` or `ProjectIdentifier` when you call this operation. If both are specified, `ProjectId` takes precedence.
   * 
   * @example
   * 10000
   */
  projectId?: number;
  /**
   * @remarks
   * The name of the DataWorks workspace. You can obtain the name from the workspace configuration in the DataWorks console. If `ProjectId` is not specified, you must specify `ProjectIdentifier`. The system searches for the workspace by name.
   * 
   * @example
   * dw_project
   */
  projectIdentifier?: string;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      parentFolderPath: 'ParentFolderPath',
      projectId: 'ProjectId',
      projectIdentifier: 'ProjectIdentifier',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      parentFolderPath: 'string',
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

