// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateProjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the newly created workspace. After this operation returns, pass this value as the `Id` to [GetProject](https://api.aliyun.com/document/dataworks-public/2024-05-18/GetProject) and check `Project.Status` for the initialization result.
   * 
   * @example
   * 123456
   */
  id?: number;
  /**
   * @remarks
   * **[Deprecated]** The ID of the DataWorks workspace created in this request. Note: This field is deprecated. Use the Id field instead.
   * 
   * @example
   * 123456
   * 
   * @deprecated
   */
  projectId?: number;
  /**
   * @remarks
   * The request ID. You can use this ID to locate logs and troubleshoot issues.
   * 
   * @example
   * AFBB799F-8578-51C5-A766-E922EDB8XXXX
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      projectId: 'ProjectId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      projectId: 'number',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

