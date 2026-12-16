// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetProjectRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the DataWorks workspace to query. You can obtain this ID from the `Id` parameter returned by the [CreateProject](https://api.aliyun.com/document/dataworks-public/2024-05-18/CreateProject) operation or the `PagingInfo.Projects[].Id` parameter returned by the [ListProjects](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListProjects) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  id?: number;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

