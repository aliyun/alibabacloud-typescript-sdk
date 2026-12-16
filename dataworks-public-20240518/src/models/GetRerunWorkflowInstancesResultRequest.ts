// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetRerunWorkflowInstancesResultRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the asynchronous rerun operation. You can obtain the value from the `OperationId` parameter returned by the [RerunWorkflowInstances](https://api.aliyun.com/document/dataworks-public/2024-05-18/RerunWorkflowInstances) operation.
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

