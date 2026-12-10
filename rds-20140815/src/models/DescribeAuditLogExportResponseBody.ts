// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAuditLogExportResponseBody extends $dara.Model {
  /**
   * @remarks
   * The short-lived signed OSS download URL.
   * 
   * @example
   * example
   */
  downloadUrl?: string;
  /**
   * @remarks
   * The error code returned when the task fails.
   * 
   * @example
   * example
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the task fails.
   * 
   * @example
   * example
   */
  errorMessage?: string;
  /**
   * @remarks
   * The expiration time of the exported file.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  expireTime?: string;
  /**
   * @remarks
   * The ID of the export task.
   * 
   * @example
   * example
   */
  exportId?: string;
  /**
   * @remarks
   * The number of exported records.
   * 
   * @example
   * 1
   */
  exportedRows?: number;
  /**
   * @remarks
   * The name of the exported file.
   * 
   * @example
   * example
   */
  fileName?: string;
  /**
   * @remarks
   * The size of the exported file. Unit: bytes.
   * 
   * @example
   * 1
   */
  fileSize?: number;
  /**
   * @remarks
   * The progress of the task. Valid values: 0 to 100.
   * 
   * @example
   * 1
   */
  progress?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000000
   */
  requestId?: string;
  /**
   * @remarks
   * The status of the task.
   * 
   * @example
   * READY
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      downloadUrl: 'DownloadUrl',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      expireTime: 'ExpireTime',
      exportId: 'ExportId',
      exportedRows: 'ExportedRows',
      fileName: 'FileName',
      fileSize: 'FileSize',
      progress: 'Progress',
      requestId: 'RequestId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      downloadUrl: 'string',
      errorCode: 'string',
      errorMessage: 'string',
      expireTime: 'string',
      exportId: 'string',
      exportedRows: 'number',
      fileName: 'string',
      fileSize: 'number',
      progress: 'number',
      requestId: 'string',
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

