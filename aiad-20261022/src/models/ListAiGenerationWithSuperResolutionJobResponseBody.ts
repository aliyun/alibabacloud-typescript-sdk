// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAiGenerationWithSuperResolutionJobResponseBodyJobsInputAssets extends $dara.Model {
  /**
   * @remarks
   * The asset index. Indexes under the same purpose are unique.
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
   * The purpose of this asset in the video generation process.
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

export class ListAiGenerationWithSuperResolutionJobResponseBodyJobsJobParams extends $dara.Model {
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

export class ListAiGenerationWithSuperResolutionJobResponseBodyJobsOutputs extends $dara.Model {
  /**
   * @remarks
   * The media asset ID of the video after super-resolution.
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

export class ListAiGenerationWithSuperResolutionJobResponseBodyJobsSuperResolution extends $dara.Model {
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
   * The enhancement strength. This parameter has a value only for the pro algorithm.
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

export class ListAiGenerationWithSuperResolutionJobResponseBodyJobs extends $dara.Model {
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
   * The time when the task was created, in ISO 8601 format with a time zone.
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
   * The assets used for this generation. An empty array is returned for text-to-video.
   * 
   * This parameter is required.
   */
  inputAssets?: ListAiGenerationWithSuperResolutionJobResponseBodyJobsInputAssets[];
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
  jobParams?: ListAiGenerationWithSuperResolutionJobResponseBodyJobsJobParams;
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
   * The list of final videos. It contains one video when the task status is Finished and an empty array in other states.
   * 
   * This parameter is required.
   */
  outputs?: ListAiGenerationWithSuperResolutionJobResponseBodyJobsOutputs[];
  /**
   * @remarks
   * The task prompt.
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
   * The task status. Created indicates that the task is created. Executing indicates that the task is being processed. Finished indicates that the task is completed. Failed indicates that the task has failed.
   * 
   * This parameter is required.
   * 
   * @example
   * Finished
   */
  status?: string;
  /**
   * @remarks
   * The actual configuration used for this super-resolution.
   * 
   * This parameter is required.
   */
  superResolution?: ListAiGenerationWithSuperResolutionJobResponseBodyJobsSuperResolution;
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
      inputAssets: { 'type': 'array', 'itemType': ListAiGenerationWithSuperResolutionJobResponseBodyJobsInputAssets },
      jobId: 'string',
      jobParams: ListAiGenerationWithSuperResolutionJobResponseBodyJobsJobParams,
      jobType: 'string',
      model: 'string',
      outputs: { 'type': 'array', 'itemType': ListAiGenerationWithSuperResolutionJobResponseBodyJobsOutputs },
      prompt: 'string',
      resolution: 'string',
      status: 'string',
      superResolution: ListAiGenerationWithSuperResolutionJobResponseBodyJobsSuperResolution,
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

export class ListAiGenerationWithSuperResolutionJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * The tasks on the current page, sorted in descending order by creation time. An empty array is returned if no matching records are found.
   * 
   * This parameter is required.
   */
  jobs?: ListAiGenerationWithSuperResolutionJobResponseBodyJobs[];
  /**
   * @remarks
   * The current page number.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The maximum number of tasks returned per page.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  pageSize?: number;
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
  /**
   * @remarks
   * The total number of tasks that match the filter conditions.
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
      jobs: { 'type': 'array', 'itemType': ListAiGenerationWithSuperResolutionJobResponseBodyJobs },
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

