// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryDataTrackResultDownloadStatusResponseBodyStatusResult extends $dara.Model {
  /**
   * @remarks
   * The status of the download task. Valid values:
   * - **INIT**: The task is initialized.
   * - **LISTING**: The task is being initialized. This is a transient intermediate state.
   * - **DOWNLOADING**: The download is in progress.
   * - **DOWNLOAD_SUCCESS**: The download succeeded.
   * - **DOWNLOAD_FAIL**: The download failed.
   * 
   * @example
   * DOWNLOAD_SUCCESS
   */
  downloadStatus?: string;
  /**
   * @remarks
   * The download URL. This parameter is returned only when the status of the download task is DOWNLOAD_SUCCESS.
   * 
   * @example
   * https://idbsaasstore.oss-cn-zhangjiakou.aliyuncs.com/****_REDO_31201_207.zip?Expires=1682239593&OSSAccessKeyId=****&Signature=****
   */
  downloadUrl?: string;
  /**
   * @remarks
   * The status description.
   * 
   * @example
   * SUCCESS
   */
  statusDesc?: string;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 69
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      downloadStatus: 'DownloadStatus',
      downloadUrl: 'DownloadUrl',
      statusDesc: 'StatusDesc',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      downloadStatus: 'string',
      downloadUrl: 'string',
      statusDesc: 'string',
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

export class QueryDataTrackResultDownloadStatusResponseBody extends $dara.Model {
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
   * The request ID.
   * 
   * @example
   * 0C1CB646-1DE4-4AD0-B4A4-7D47DD52E931
   */
  requestId?: string;
  /**
   * @remarks
   * The download progress information.
   */
  statusResult?: QueryDataTrackResultDownloadStatusResponseBodyStatusResult;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * - **true**: The request was successful.
   * - **false**: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      requestId: 'RequestId',
      statusResult: 'StatusResult',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
      requestId: 'string',
      statusResult: QueryDataTrackResultDownloadStatusResponseBodyStatusResult,
      success: 'boolean',
    };
  }

  validate() {
    if(this.statusResult && typeof (this.statusResult as any).validate === 'function') {
      (this.statusResult as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

