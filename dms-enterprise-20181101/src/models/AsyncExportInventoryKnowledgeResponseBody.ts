// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AsyncExportInventoryKnowledgeResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the asynchronous export task, which is used to poll the task status by calling GetInventoryExportTaskStatus.
   * 
   * @example
   * 4b3a9729-bf4f-4a5f-ad34-579f06e45cc9
   */
  exportTaskId?: number;
  /**
   * @remarks
   * The recommended file name.
   * 
   * @example
   * insert.sql
   */
  fileName?: string;
  /**
   * @remarks
   * The status of the task. The value is RUNNING when the task is successfully submitted.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      exportTaskId: 'ExportTaskId',
      fileName: 'FileName',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      exportTaskId: 'number',
      fileName: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AsyncExportInventoryKnowledgeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the inventory task.
   */
  data?: AsyncExportInventoryKnowledgeResponseBodyData;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * UnknownError
   */
  errorMessage?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 0C1CB646-1DE4-4AD0-B4A4-7D47DD52E931
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * - **true**: The request is successful.
   * - **false**: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: AsyncExportInventoryKnowledgeResponseBodyData,
      errorCode: 'string',
      errorMessage: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

