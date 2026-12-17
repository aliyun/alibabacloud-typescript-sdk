// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAiGenerationWithSuperResolutionJobResponseBodyJobInputAssets extends $dara.Model {
  /**
   * @remarks
   * The index of the asset. Indexes are unique within the same purpose.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  index?: number;
  /**
   * @remarks
   * The ID of the asset used to generate the original video.
   * 
   * This parameter is required.
   * 
   * @example
   * d4eb4610c6f271f1a20de6e6c4586301
   */
  mediaId?: string;
  /**
   * @remarks
   * The purpose of the asset in the video generation process.
   * 
   * This parameter is required.
   * 
   * @example
   * first_frame
   */
  slot?: string;
  /**
   * @remarks
   * The ID of the upload record provided when the task is submitted.
   * 
   * @example
   * upl_ed0a64b584be4f97911a252435e4f3aa
   */
  uploadRecordId?: string;
  static names(): { [key: string]: string } {
    return {
      index: 'Index',
      mediaId: 'MediaId',
      slot: 'Slot',
      uploadRecordId: 'UploadRecordId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      index: 'number',
      mediaId: 'string',
      slot: 'string',
      uploadRecordId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAiGenerationWithSuperResolutionJobResponseBodyJobJobParams extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to generate audio.
   * 
   * @example
   * true
   */
  enableAudio?: boolean;
  /**
   * @remarks
   * Specifies whether to automatically expand the prompt. This parameter applies only to the Wan 3.0 series.
   * 
   * @example
   * true
   */
  promptExtend?: boolean;
  /**
   * @remarks
   * The random seed. This parameter applies only to the Wan 3.0 series.
   * 
   * @example
   * 58342031
   */
  seed?: number;
  /**
   * @remarks
   * Specifies whether to enable the model watermark when generating the original video.
   * 
   * @example
   * false
   */
  watermark?: boolean;
  static names(): { [key: string]: string } {
    return {
      enableAudio: 'EnableAudio',
      promptExtend: 'PromptExtend',
      seed: 'Seed',
      watermark: 'Watermark',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enableAudio: 'boolean',
      promptExtend: 'boolean',
      seed: 'number',
      watermark: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAiGenerationWithSuperResolutionJobResponseBodyJobOutputs extends $dara.Model {
  /**
   * @remarks
   * The media asset ID of the super-resolution video.
   * 
   * This parameter is required.
   * 
   * @example
   * 65a43af0d9e471f1bf8af6e7e57a6602
   */
  mediaId?: string;
  /**
   * @remarks
   * The temporary playback or download URL of the final video. This field can be null if the URL is temporarily unavailable.
   * 
   * @example
   * https://media.example.com/video/65a43af0d9e471f1bf8af6e7e57a6602.mp4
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

export class GetAiGenerationWithSuperResolutionJobResponseBodyJobSuperResolution extends $dara.Model {
  /**
   * @remarks
   * The effective super-resolution algorithm.
   * 
   * This parameter is required.
   * 
   * @example
   * pro
   */
  algoType?: string;
  /**
   * @remarks
   * The enhancement strength. This parameter has a value only when the pro algorithm is used.
   * 
   * @example
   * mid
   */
  strength?: string;
  /**
   * @remarks
   * The target number of pixels for the short side of the final video.
   * 
   * This parameter is required.
   * 
   * @example
   * 2160
   */
  targetResolution?: number;
  static names(): { [key: string]: string } {
    return {
      algoType: 'AlgoType',
      strength: 'Strength',
      targetResolution: 'TargetResolution',
    };
  }

  static types(): { [key: string]: any } {
    return {
      algoType: 'string',
      strength: 'string',
      targetResolution: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAiGenerationWithSuperResolutionJobResponseBodyJob extends $dara.Model {
  /**
   * @remarks
   * The aspect ratio setting of the original video.
   * 
   * This parameter is required.
   * 
   * @example
   * 16:9
   */
  aspectRatio?: string;
  /**
   * @remarks
   * The duration of the original video, in seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 5
   */
  duration?: number;
  /**
   * @remarks
   * The English error message returned when the task fails.
   * 
   * @example
   * An external service is temporarily unavailable
   */
  errorMessage?: string;
  /**
   * @remarks
   * The time when the task was created, in ISO 8601 format with time zone.
   * 
   * This parameter is required.
   * 
   * Use the UTC time format: yyyy-MM-ddTHH:mmZ
   * 
   * @example
   * 2026-12-17T06:45:35.068+00:00
   */
  gmtCreateTime?: string;
  /**
   * @remarks
   * The assets used for this generation. This is an empty array for text-to-video tasks.
   * 
   * This parameter is required.
   */
  inputAssets?: GetAiGenerationWithSuperResolutionJobResponseBodyJobInputAssets[];
  /**
   * @remarks
   * The ID of the task returned when the task is submitted.
   * 
   * This parameter is required.
   * 
   * @example
   * agsr_548b051341e04d39833554ff55f0fceb
   */
  jobId?: string;
  /**
   * @remarks
   * The model parameters used for this generation.
   * 
   * This parameter is required.
   */
  jobParams?: GetAiGenerationWithSuperResolutionJobResponseBodyJobJobParams;
  /**
   * @remarks
   * The actual generation method.
   * 
   * This parameter is required.
   * 
   * @example
   * image_to_video
   */
  jobType?: string;
  /**
   * @remarks
   * The model used to generate the original video.
   * 
   * This parameter is required.
   * 
   * @example
   * wan3.0-video-prime
   */
  model?: string;
  /**
   * @remarks
   * The list of final videos. This list contains one video when the task status is Finished, and is an empty array in other states.
   * 
   * This parameter is required.
   */
  outputs?: GetAiGenerationWithSuperResolutionJobResponseBodyJobOutputs[];
  /**
   * @remarks
   * The prompt for the task.
   * 
   * This parameter is required.
   * 
   * @example
   * A blue paper boat drifts slowly on the water surface, with the camera moving steadily forward
   */
  prompt?: string;
  /**
   * @remarks
   * The resolution of the original video.
   * 
   * This parameter is required.
   * 
   * @example
   * 720P
   */
  resolution?: string;
  /**
   * @remarks
   * The status of the task. Created indicates that the task is created, Executing indicates that the task is being processed, Finished indicates that the task is completed, and Failed indicates that the task failed.
   * 
   * This parameter is required.
   * 
   * @example
   * Finished
   */
  status?: string;
  /**
   * @remarks
   * The actual configurations used for super-resolution.
   * 
   * This parameter is required.
   */
  superResolution?: GetAiGenerationWithSuperResolutionJobResponseBodyJobSuperResolution;
  static names(): { [key: string]: string } {
    return {
      aspectRatio: 'AspectRatio',
      duration: 'Duration',
      errorMessage: 'ErrorMessage',
      gmtCreateTime: 'GmtCreateTime',
      inputAssets: 'InputAssets',
      jobId: 'JobId',
      jobParams: 'JobParams',
      jobType: 'JobType',
      model: 'Model',
      outputs: 'Outputs',
      prompt: 'Prompt',
      resolution: 'Resolution',
      status: 'Status',
      superResolution: 'SuperResolution',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aspectRatio: 'string',
      duration: 'number',
      errorMessage: 'string',
      gmtCreateTime: 'string',
      inputAssets: { 'type': 'array', 'itemType': GetAiGenerationWithSuperResolutionJobResponseBodyJobInputAssets },
      jobId: 'string',
      jobParams: GetAiGenerationWithSuperResolutionJobResponseBodyJobJobParams,
      jobType: 'string',
      model: 'string',
      outputs: { 'type': 'array', 'itemType': GetAiGenerationWithSuperResolutionJobResponseBodyJobOutputs },
      prompt: 'string',
      resolution: 'string',
      status: 'string',
      superResolution: GetAiGenerationWithSuperResolutionJobResponseBodyJobSuperResolution,
    };
  }

  validate() {
    if(Array.isArray(this.inputAssets)) {
      $dara.Model.validateArray(this.inputAssets);
    }
    if(this.jobParams && typeof (this.jobParams as any).validate === 'function') {
      (this.jobParams as any).validate();
    }
    if(Array.isArray(this.outputs)) {
      $dara.Model.validateArray(this.outputs);
    }
    if(this.superResolution && typeof (this.superResolution as any).validate === 'function') {
      (this.superResolution as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAiGenerationWithSuperResolutionJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the video generation and automatic super-resolution task.
   * 
   * This parameter is required.
   */
  job?: GetAiGenerationWithSuperResolutionJobResponseBodyJob;
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * This parameter is required.
   * 
   * @example
   * 6D3E1B7C-E307-5C00-A184-DFD5BC0EA564
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Check the task status for the execution result of the task.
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
      job: GetAiGenerationWithSuperResolutionJobResponseBodyJob,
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

