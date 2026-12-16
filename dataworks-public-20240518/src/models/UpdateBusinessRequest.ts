// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateBusinessRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the business flow.
   * 
   * You can call the [ListBusiness](https://help.aliyun.com/document_detail/173945.html) operation to obtain the ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 300001
   */
  businessId?: number;
  /**
   * @remarks
   * The name of the business flow.
   * 
   * You can call the [ListBusiness](https://help.aliyun.com/document_detail/173945.html) operation to obtain the name.
   * 
   * @example
   * firstBusiness
   */
  businessName?: string;
  /**
   * @remarks
   * The description of the business flow.
   * 
   * @example
   * modified from first business
   */
  description?: string;
  /**
   * @remarks
   * The owner of the business flow.
   * 
   * You can call the [ListBusiness](https://help.aliyun.com/document_detail/173945.html) operation to obtain the owner.
   * 
   * @example
   * 34842****
   */
  owner?: string;
  /**
   * @remarks
   * The ID of the DataWorks workspace. You can [log on to the DataWorks console](https://dataworks.console.aliyun.com/workspace/list) and go to the workspace configuration page to obtain the workspace ID. You must specify either this parameter or the `ProjectIdentifier` parameter to determine the DataWorks workspace for this API call.
   * 
   * @example
   * 10001
   */
  projectId?: number;
  /**
   * @remarks
   * The name of the DataWorks workspace. You can log on to the [DataWorks console](https://dataworks.console.aliyun.com/workspace/list) and go to the workspace configuration page to obtain the workspace name. You must specify either this parameter or the `ProjectId` parameter to determine the DataWorks workspace for this API call.
   * 
   * @example
   * project_dw
   */
  projectIdentifier?: string;
  static names(): { [key: string]: string } {
    return {
      businessId: 'BusinessId',
      businessName: 'BusinessName',
      description: 'Description',
      owner: 'Owner',
      projectId: 'ProjectId',
      projectIdentifier: 'ProjectIdentifier',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessId: 'number',
      businessName: 'string',
      description: 'string',
      owner: 'string',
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

