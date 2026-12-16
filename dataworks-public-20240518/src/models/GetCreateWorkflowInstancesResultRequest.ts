// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCreateWorkflowInstancesResultRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the asynchronous creation operation. You can obtain this ID from the `OperationId` returned by [CreateWorkflowInstances](https://api.aliyun.com/document/dataworks-public/2024-05-18/CreateWorkflowInstances).
   * 
   * This parameter is required.
   * 
   * @example
   * e15ad21c-b0e9-4792-8f55-b037xxxxxxxx
   */
  operationId?: string;
  static names(): { [key: string]: string } {
    return {
      operationId: 'OperationId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      operationId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

