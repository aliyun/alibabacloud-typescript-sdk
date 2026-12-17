// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVideoSuperResolutionJobResponseBodyJobResult extends $dara.Model {
  /**
   * @remarks
   * The new media asset ID of the output video. This is saved as a persistent identifier for the output.
   * 
   * This parameter is required.
   * 
   * @example
   * 427b4e9c393871f1bbf333f728366402
   */
  mediaId?: string;
  /**
   * @remarks
   * The temporary playback or download URL of the super-resolved video. This field can be null if the URL is temporarily unavailable. You can query it later by MediaId.
   * 
   * @example
   * https://cdn.example.com/assets/2030/01/07/08/video/427b4e9c393871f1bbf333f728366402.mp4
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

export class GetVideoSuperResolutionJobResponseBodyJob extends $dara.Model {
  /**
   * @remarks
   * The actual effective algorithm tier.
   * 
   * This parameter is required.
   * 
   * @example
   * pro
   */
  algoType?: string;
  /**
   * @remarks
   * The current processing stage. SUPER_RESOLUTION indicates video super resolution, and MEDIA_REGISTER indicates registering the video after super resolution.
   * 
   * This parameter is required.
   * 
   * @example
   * MEDIA_REGISTER
   */
  currentStep?: string;
  /**
   * @remarks
   * The error message that can be displayed to users. This field has a value only when the status is FAILED. The language is determined by the YikeLang parameter of the current query.
   * 
   * @example
   * No relevant resources found
   */
  displayErrorMessage?: string;
  /**
   * @remarks
   * The error code when the job fails.
   * 
   * @example
   * ResourceNotFound
   */
  errorCode?: string;
  /**
   * @remarks
   * The common English description of the job failure. This field has a value only when the status is FAILED.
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
   * The business ID of the job, which is returned by the submit operation.
   * 
   * This parameter is required.
   * 
   * @example
   * vsr_6219895b81ce472a93d28a7466ffa24e
   */
  jobId?: string;
  /**
   * @remarks
   * The media asset ID of the source video when the job is submitted.
   * 
   * This parameter is required.
   * 
   * @example
   * 29fe30a0efa971f1ae2a7937aca6df02
   */
  mediaId?: string;
  /**
   * @remarks
   * The super-resolution result. This is returned when the job status is FINISHED, and is null in other states.
   */
  result?: GetVideoSuperResolutionJobResponseBodyJobResult;
  /**
   * @remarks
   * Provided when the job fails. A value of true indicates that the job can be resubmitted. A new ClientToken must be used to re-execute the job.
   * 
   * @example
   * false
   */
  retryable?: boolean;
  /**
   * @remarks
   * The business status of the job. FINISHED indicates success, and FAILED indicates failure. A successful query does not mean that the job is successful. Valid values: CREATED, EXECUTING, FINISHED, and FAILED.
   * 
   * This parameter is required.
   * 
   * @example
   * FINISHED
   */
  status?: string;
  /**
   * @remarks
   * The actual effective enhancement strength. This value is null for standard. If not specified for pro, the value is mid.
   * 
   * @example
   * mid
   */
  strength?: string;
  /**
   * @remarks
   * The actual effective pixel count of the short side of the output.
   * 
   * This parameter is required.
   * 
   * @example
   * 1080
   */
  targetResolution?: number;
  /**
   * @remarks
   * The custom JSON string saved during submission. This value is null if not provided.
   * 
   * @example
   * {"campaign":"spring-demo"}
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      algoType: 'AlgoType',
      currentStep: 'CurrentStep',
      displayErrorMessage: 'DisplayErrorMessage',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      gmtCreateTime: 'GmtCreateTime',
      gmtModifiedTime: 'GmtModifiedTime',
      jobId: 'JobId',
      mediaId: 'MediaId',
      result: 'Result',
      retryable: 'Retryable',
      status: 'Status',
      strength: 'Strength',
      targetResolution: 'TargetResolution',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      algoType: 'string',
      currentStep: 'string',
      displayErrorMessage: 'string',
      errorCode: 'string',
      errorMessage: 'string',
      gmtCreateTime: 'string',
      gmtModifiedTime: 'string',
      jobId: 'string',
      mediaId: 'string',
      result: GetVideoSuperResolutionJobResponseBodyJobResult,
      retryable: 'boolean',
      status: 'string',
      strength: 'string',
      targetResolution: 'number',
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

export class GetVideoSuperResolutionJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The job details.
   * 
   * This parameter is required.
   */
  job?: GetVideoSuperResolutionJobResponseBodyJob;
  /**
   * @remarks
   * The ID of the request.
   * 
   * This parameter is required.
   * 
   * @example
   * C2F39EDC-5806-5A97-A254-CF6B63F43F57
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. The value is true if the request is successful.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      job: 'Job',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      job: GetVideoSuperResolutionJobResponseBodyJob,
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.job && typeof (this.job as any).validate === 'function') {
      (this.job as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

