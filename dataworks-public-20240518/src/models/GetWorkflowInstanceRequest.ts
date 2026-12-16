// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetWorkflowInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the workflow instance to query. Call [ListWorkflowInstances](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListWorkflowInstances) with `ProjectId` and `BizDate`, and obtain the ID from `PagingInfo.WorkflowInstances[].Id` in the response.
   * 
   * This parameter is required.
   * 
   * @example
   * 1234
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

