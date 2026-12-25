// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetInventoryExportTaskStatusResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The temporary download URL for the XLSX file. This parameter is returned when the status is SUCCESS and is an OSS pre-signed URL.
   * 
   * @example
   * https://cas-documents-service.oss-cn-shanghai.aliyuncs.com/Batch_Upload_Monitor_Domain.xlsx?Expires=1753150095&OSSAccessKeyId=LTAIuSosQIEgsbko&Signature=d3pTFzTD07pXU11x7%2FekBbWqQfk%3D
   */
  downloadUrl?: string;
  /**
   * @remarks
   * The reason for the failure. This parameter is returned when the status is FAILED.
   * 
   * @example
   * NoPermission
   */
  errorMessage?: string;
  /**
   * @remarks
   * The expiration time of the download URL. The value is a UNIX timestamp in milliseconds. This parameter is returned when the status is SUCCESS.
   * 
   * @example
   * 1761448390
   */
  expireTime?: number;
  /**
   * @remarks
   * The ID of the asynchronous export task.
   * 
   * @example
   * edd26f83-a5b0-4b7a-950b-ec4cd1b75397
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
   * The status of the task. Valid values: INIT, RUNNING, SUCCESS, and FAILED.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The total number of exported records. This parameter is returned when the status is SUCCESS.
   * 
   * @example
   * 100
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      downloadUrl: 'DownloadUrl',
      errorMessage: 'ErrorMessage',
      expireTime: 'ExpireTime',
      exportTaskId: 'ExportTaskId',
      fileName: 'FileName',
      status: 'Status',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      downloadUrl: 'string',
      errorMessage: 'string',
      expireTime: 'number',
      exportTaskId: 'number',
      fileName: 'string',
      status: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInventoryExportTaskStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The paginated results of table assets.
   */
  data?: GetInventoryExportTaskStatusResponseBodyData;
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
      data: GetInventoryExportTaskStatusResponseBodyData,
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

