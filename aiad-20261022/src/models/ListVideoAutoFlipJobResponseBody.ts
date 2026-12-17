// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListVideoAutoFlipJobResponseBodyJobsResult extends $dara.Model {
  /**
   * @remarks
   * The new media asset ID of the output video. This ID is saved as a persistent identifier for the output.
   * 
   * This parameter is required.
   * 
   * @example
   * c0ceaa22b24b71f1bb0aa60d9a55df02
   */
  mediaId?: string;
  /**
   * @remarks
   * The temporary playback or download URL of the output. If the media asset is temporarily unavailable, you can query it later by using MediaId.
   * 
   * @example
   * https://cdn.example.com/assets/2030/01/07/08/video/c0ceaa22b24b71f1bb0aa60d9a55df02.mp4
   */
  mediaUrl?: string;
  static names(): { [key: string]: string } {
    return {
      mediaId: 'MediaId',
      mediaUrl: 'MediaUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mediaId: 'string',
      mediaUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListVideoAutoFlipJobResponseBodyJobs extends $dara.Model {
  /**
   * @remarks
   * The current task step of the node.
   * 
   * This parameter is required.
   * 
   * @example
   * MEDIA_REGISTER
   */
  currentStep?: string;
  /**
   * @remarks
   * The error message that can be displayed to users. This parameter has a value only when the task status is FAILED. The language is determined by the YikeLang parameter in the current query.
   * 
   * @example
   * Resource not found
   */
  displayErrorMessage?: string;
  /**
   * @remarks
   * The error code returned when the task fails.
   * 
   * @example
   * ResourceNotFound
   */
  errorCode?: string;
  /**
   * @remarks
   * The common English description of the task failure. This parameter has a value only when the task status is FAILED.
   * 
   * @example
   * The requested resource was not found
   */
  errorMessage?: string;
  /**
   * @remarks
   * The creation time in ISO 8601 format.
   * 
   * This parameter is required.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2030-01-07T08:00:00Z
   */
  gmtCreateTime?: string;
  /**
   * @remarks
   * The last update time in ISO 8601 format.
   * 
   * This parameter is required.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2030-01-07T08:00:05Z
   */
  gmtModifiedTime?: string;
  /**
   * @remarks
   * The business ID of the task, which is returned by the submit operation.
   * 
   * This parameter is required.
   * 
   * @example
   * vaf_1e513a549c2e45d1abfd1c1493f524a0
   */
  jobId?: string;
  /**
   * @remarks
   * The media asset ID of the source video when the task is submitted.
   * 
   * This parameter is required.
   * 
   * @example
   * 29fe30a0efa971f1ae2a7937aca6df02
   */
  mediaId?: string;
  /**
   * @remarks
   * The height of the output video, in pixels. This parameter is required and must be a positive integer. No default value is provided. The value is not limited to portrait mode or a 9:16 aspect ratio.
   * 
   * This parameter is required.
   * 
   * @example
   * 1920
   */
  outputHeight?: number;
  /**
   * @remarks
   * The width of the output video, in pixels. This parameter is required and must be a positive integer. No default value is provided.
   * 
   * This parameter is required.
   * 
   * @example
   * 1080
   */
  outputWidth?: number;
  /**
   * @remarks
   * The task result. This parameter has a value only when Status is FINISHED. Otherwise, the value is null.
   */
  result?: ListVideoAutoFlipJobResponseBodyJobsResult;
  /**
   * @remarks
   * Indicates whether the task can be retried. This parameter is provided when the task fails. A value of true indicates that the task can be resubmitted. To re-execute the task, you must use a new ClientToken.
   */
  retryable?: boolean;
  /**
   * @remarks
   * The business status of the task. A value of FINISHED indicates success, and a value of FAILED indicates failure. A successful query does not mean that the task is successful. Valid values: CREATED, EXECUTING, FINISHED, and FAILED.
   * 
   * This parameter is required.
   * 
   * @example
   * FINISHED
   */
  status?: string;
  /**
   * @remarks
   * The custom JSON string saved when the task is submitted. If this parameter is not specified, the value is null.
   * 
   * @example
   * {"campaign":"spring-demo"}
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      currentStep: 'CurrentStep',
      displayErrorMessage: 'DisplayErrorMessage',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      gmtCreateTime: 'GmtCreateTime',
      gmtModifiedTime: 'GmtModifiedTime',
      jobId: 'JobId',
      mediaId: 'MediaId',
      outputHeight: 'OutputHeight',
      outputWidth: 'OutputWidth',
      result: 'Result',
      retryable: 'Retryable',
      status: 'Status',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentStep: 'string',
      displayErrorMessage: 'string',
      errorCode: 'string',
      errorMessage: 'string',
      gmtCreateTime: 'string',
      gmtModifiedTime: 'string',
      jobId: 'string',
      mediaId: 'string',
      outputHeight: 'number',
      outputWidth: 'number',
      result: ListVideoAutoFlipJobResponseBodyJobsResult,
      retryable: 'boolean',
      status: 'string',
      userData: 'string',
    };
  }

  validate() {
    if(this.result && typeof (this.result as any).validate === 'function') {
      (this.result as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListVideoAutoFlipJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The tasks on the current page, sorted in descending order of creation time. If no data is found, an empty array is returned.
   * 
   * This parameter is required.
   */
  jobs?: ListVideoAutoFlipJobResponseBodyJobs[];
  /**
   * @remarks
   * The current page number. Pages start from 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries returned per page.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * This parameter is required.
   * 
   * @example
   * 4CE6F4F7-6C36-54FC-A8B1-F65268E3934E
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. A value of true indicates success.
   * 
   * This parameter is required.
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of tasks that match the query conditions.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  total?: number;
  static names(): { [key: string]: string } {
    return {
      jobs: 'Jobs',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      success: 'Success',
      total: 'Total',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobs: { 'type': 'array', 'itemType': ListVideoAutoFlipJobResponseBodyJobs },
      pageNumber: 'number',
      pageSize: 'number',
      requestId: 'string',
      success: 'boolean',
      total: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.jobs)) {
      $dara.Model.validateArray(this.jobs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

