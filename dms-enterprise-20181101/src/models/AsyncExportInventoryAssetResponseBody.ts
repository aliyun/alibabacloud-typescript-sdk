// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AsyncExportInventoryAssetResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the asynchronous export task, which is used to poll the task status by calling GetInventoryExportTaskStatus.
   * 
   * @example
   * 3b5ab724e92f4a0ba890c95fc459636f
   */
  exportTaskId?: number;
  /**
   * @remarks
   * The recommended file name.
   * 
   * @example
   * /crm-order-biz%3Bsrc%3Bmain%3Bresources%3Bmybatis%3Bmappers%3Brrscrm%3BOrderOutCountMapper.xml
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

export class AsyncExportInventoryAssetResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the call is successful.
   */
  data?: AsyncExportInventoryAssetResponseBodyData;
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
      data: AsyncExportInventoryAssetResponseBodyData,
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

