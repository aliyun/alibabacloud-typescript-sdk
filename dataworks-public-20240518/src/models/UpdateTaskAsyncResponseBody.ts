// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTaskAsyncResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the asynchronous update operation. Pass this ID to the `OperationId` parameter of [GetUpdateTaskResult](https://api.aliyun.com/document/dataworks-public/2024-05-18/GetUpdateTaskResult) to query the update result.
   * 
   * @example
   * e15ad21c-b0e9-4792-8f55-b037xxxxxxxx
   */
  operationId?: string;
  /**
   * @remarks
   * The unique ID of the request. You can use this ID to troubleshoot issues if an error occurs.
   * 
   * @example
   * 10000001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      operationId: 'OperationId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      operationId: 'string',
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

