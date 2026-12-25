// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDataTrackJobDegreeResponseBodyJobDegree extends $dara.Model {
  /**
   * @remarks
   * The progress of downloading log files. The progress value ranges from 0 to 1. A value of 1 indicates that the log files have been downloaded.
   * 
   * @example
   * 1
   */
  downloadCompletionDegree?: number;
  /**
   * @remarks
   * The progress of parsing log files. The progress value ranges from 0 to 1. A value of 1 indicates that the log files have been parsed.
   * 
   * @example
   * 1
   */
  filterCompletionDegree?: number;
  /**
   * @remarks
   * The status of the data tracking task. Valid values:
   * - **INIT**: The task is being initialized.
   * - **LISTING**: The task is retrieving the binary log list.
   * - **LIST_SUCCESS**: The binary log list has been retrieved.
   * - **DOWNLOADING**: The task is downloading binary logs.
   * - **DOWNLOAD_FAIL**: The binary log download failed.
   * - **DOWNLOAD_SUCCESS**: The binary log download is complete.
   * - **FILTERING**: The task is parsing binary logs.
   * - **FILTER_FAIL**: The binary log parsing failed.
   * - **FILTER_SUCCESS**: The binary log parsing is complete.
   * 
   * @example
   * FILTER_SUCCESS
   */
  jobStatus?: string;
  /**
   * @remarks
   * The progress of log retrieval. The progress value ranges from 0 to 1. A value of 1 indicates that log processing is complete.
   * 
   * @example
   * 1
   */
  listCompletionDegree?: number;
  /**
   * @remarks
   * The status description.
   * 
   * @example
   * searching success
   */
  statusDesc?: string;
  static names(): { [key: string]: string } {
    return {
      downloadCompletionDegree: 'DownloadCompletionDegree',
      filterCompletionDegree: 'FilterCompletionDegree',
      jobStatus: 'JobStatus',
      listCompletionDegree: 'ListCompletionDegree',
      statusDesc: 'StatusDesc',
    };
  }

  static types(): { [key: string]: any } {
    return {
      downloadCompletionDegree: 'number',
      filterCompletionDegree: 'number',
      jobStatus: 'string',
      listCompletionDegree: 'number',
      statusDesc: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetDataTrackJobDegreeResponseBody extends $dara.Model {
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
   * The task progress details.
   */
  jobDegree?: GetDataTrackJobDegreeResponseBodyJobDegree;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * C51420E3-144A-4A94-B473-8662FCF4AD10
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request succeeded. Valid values:
   * - **true**: The request succeeded.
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
      jobDegree: 'JobDegree',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
      jobDegree: GetDataTrackJobDegreeResponseBodyJobDegree,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.jobDegree && typeof (this.jobDegree as any).validate === 'function') {
      (this.jobDegree as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

