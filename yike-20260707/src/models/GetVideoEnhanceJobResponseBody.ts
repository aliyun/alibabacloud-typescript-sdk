// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVideoEnhanceJobResponseBodyArtifacts extends $dara.Model {
  /**
   * @remarks
   * The artifact ID, which is the media asset ID. This parameter is returned only when the status is completed.
   * 
   * @example
   * xxxx77i16crgqtn96ip914bmixxxx
   */
  assetId?: string;
  /**
   * @remarks
   * The artifact name, which remains consistent across calls.
   * 
   * @example
   * test_pre
   */
  name?: string;
  /**
   * @remarks
   * The artifact status. Valid values: generating, completed, and failed.
   * 
   * @example
   * generating
   */
  status?: string;
  /**
   * @remarks
   * The Asset Type (video).
   * 
   * @example
   * video
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      assetId: 'AssetId',
      name: 'Name',
      status: 'Status',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetId: 'string',
      name: 'string',
      status: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetVideoEnhanceJobResponseBodyJobEnhanceResult extends $dara.Model {
  /**
   * @remarks
   * The size of the output file, in bytes.
   * 
   * @example
   * 201
   */
  fileSize?: number;
  /**
   * @remarks
   * The URL of the output file.
   * 
   * @example
   * http://xxxxxx
   */
  outputUrl?: string;
  /**
   * @remarks
   * The signed download URL.
   * 
   * @example
   * http://xxxxxx
   */
  signedUrl?: string;
  static names(): { [key: string]: string } {
    return {
      fileSize: 'FileSize',
      outputUrl: 'OutputUrl',
      signedUrl: 'SignedUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileSize: 'number',
      outputUrl: 'string',
      signedUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetVideoEnhanceJobResponseBodyJob extends $dara.Model {
  /**
   * @remarks
   * The output codec. Valid values: H264 and H265.
   * 
   * @example
   * H264
   */
  codec?: string;
  /**
   * @remarks
   * The time when the task was created.
   * 
   * @example
   * 2026-11-06T02:06:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The task result.
   * 
   * @example
   * {}
   */
  enhanceResult?: GetVideoEnhanceJobResponseBodyJobEnhanceResult;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * 400
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Task processing failed.
   */
  errorMessage?: string;
  /**
   * @remarks
   * The time when the task was completed.
   * 
   * @example
   * 2026-11-25T01:48:48Z
   */
  finishTime?: string;
  /**
   * @remarks
   * The input configuration.
   * 
   * @example
   * {"Type":"Media","Media":"xxxxxxxx"}
   */
  input?: string;
  /**
   * @remarks
   * The job ID.
   * 
   * @example
   * 0123456789abcdef0123456789abcdef
   */
  jobId?: string;
  /**
   * @remarks
   * The output media asset ID.
   * 
   * @example
   * b2fae2e0ec6371f19b2ce6e7c4586001
   */
  mediaId?: string;
  /**
   * @remarks
   * The enhancement model type. Valid value: WonderVSR-Pro.
   * 
   * @example
   * WonderVSR-Pro
   */
  model?: string;
  /**
   * @remarks
   * The job name.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The output configuration.
   * 
   * @example
   * {"Type":"Media"}
   */
  output?: string;
  /**
   * @remarks
   * The task progress. Valid values: 0 to 100.
   * 
   * @example
   * 89
   */
  progress?: number;
  /**
   * @remarks
   * The job status. Valid values:
   * - Init: Initialized.
   * - Processing: Running.
   * - Success: Succeeded.
   * - Fail: Failed.
   * - Cancelled: Canceled.
   * 
   * @example
   * Processing
   */
  status?: string;
  /**
   * @remarks
   * The time when the task was submitted.
   * 
   * @example
   * 2025-09-09T03:29:24Z
   */
  submitTime?: string;
  /**
   * @remarks
   * The short edge of the target resolution.
   * 
   * @example
   * 720
   */
  targetShortEdge?: number;
  /**
   * @remarks
   * The user pass-through data.
   * 
   * @example
   * {}
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      codec: 'Codec',
      createTime: 'CreateTime',
      enhanceResult: 'EnhanceResult',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      finishTime: 'FinishTime',
      input: 'Input',
      jobId: 'JobId',
      mediaId: 'MediaId',
      model: 'Model',
      name: 'Name',
      output: 'Output',
      progress: 'Progress',
      status: 'Status',
      submitTime: 'SubmitTime',
      targetShortEdge: 'TargetShortEdge',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      codec: 'string',
      createTime: 'string',
      enhanceResult: GetVideoEnhanceJobResponseBodyJobEnhanceResult,
      errorCode: 'string',
      errorMessage: 'string',
      finishTime: 'string',
      input: 'string',
      jobId: 'string',
      mediaId: 'string',
      model: 'string',
      name: 'string',
      output: 'string',
      progress: 'number',
      status: 'string',
      submitTime: 'string',
      targetShortEdge: 'number',
      userData: 'string',
    };
  }

  validate() {
    if(this.enhanceResult && typeof (this.enhanceResult as any).validate === 'function') {
      (this.enhanceResult as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetVideoEnhanceJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]**.
   * 
   * @example
   * [{}]
   */
  artifacts?: GetVideoEnhanceJobResponseBodyArtifacts[];
  /**
   * @remarks
   * The job details.
   * 
   * @example
   * {}
   */
  job?: GetVideoEnhanceJobResponseBodyJob;
  /**
   * @remarks
   * **[Deprecated]**.
   * 
   * @example
   * 2
   */
  polling?: number;
  /**
   * @remarks
   * RequestId
   * 
   * @example
   * ****63E8B7C7-4812-46AD-0FA56029AC86****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      artifacts: 'Artifacts',
      job: 'Job',
      polling: 'Polling',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      artifacts: { 'type': 'array', 'itemType': GetVideoEnhanceJobResponseBodyArtifacts },
      job: GetVideoEnhanceJobResponseBodyJob,
      polling: 'number',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.artifacts)) {
      $dara.Model.validateArray(this.artifacts);
    }
    if(this.job && typeof (this.job as any).validate === 'function') {
      (this.job as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

