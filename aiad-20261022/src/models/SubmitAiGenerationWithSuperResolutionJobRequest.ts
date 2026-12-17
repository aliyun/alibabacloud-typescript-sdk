// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitAiGenerationWithSuperResolutionJobRequestInputAssets extends $dara.Model {
  /**
   * @remarks
   * The serial number of the material, which must be a non-negative integer. Serial numbers under the same Slot cannot be duplicated.
   * 
   * This parameter is required.
   * 
   * @example
   * 0
   */
  index?: number;
  /**
   * @remarks
   * The ID of the registered and accessible material. Pass the media asset ID. Do not use a URL instead.
   * 
   * This parameter is required.
   * 
   * @example
   * d4eb4610c6f271f1a20de6e6c4586301
   */
  mediaId?: string;
  /**
   * @remarks
   * The purpose of the material. Use first_frame and last_frame for the first and last frames, respectively. Use reference_image, reference_video, and reference_audio for reference images, videos, and audio, respectively.
   * 
   * This parameter is required.
   * 
   * @example
   * first_frame
   */
  slot?: string;
  /**
   * @remarks
   * The upload record ID. If specified, it must correspond to the MediaId of this item.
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

export class SubmitAiGenerationWithSuperResolutionJobRequestJobParams extends $dara.Model {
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
   * Specifies whether to automatically expand the prompt. This parameter applies only to the Wan 3.0 series and is enabled by default.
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
   * Specifies whether to add the watermark of the generation model. This setting does not change the watermark rules of the platform.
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

export class SubmitAiGenerationWithSuperResolutionJobRequestSuperResolution extends $dara.Model {
  /**
   * @remarks
   * The super-resolution algorithm. A value of standard indicates the standard algorithm, and pro indicates the professional enhancement algorithm. Default value: pro.
   * 
   * @example
   * pro
   */
  algoType?: string;
  /**
   * @remarks
   * The enhancement strength. This parameter is optional only when AlgoType is set to pro. Valid values: low, mid, and high. Default value: mid. Omit this parameter when standard is used.
   * 
   * @example
   * mid
   */
  strength?: string;
  /**
   * @remarks
   * The number of pixels for the short side of the final video. This parameter is required. Valid values: 720, 1080, 1440, 2160, and 4320. For example, pass 2160 for a 16:9 4K video.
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

export class SubmitAiGenerationWithSuperResolutionJobRequest extends $dara.Model {
  /**
   * @remarks
   * The aspect ratio of the original video. A value of adaptive indicates an adaptive aspect ratio. If omitted, the default value of the selected model is used.
   * 
   * @example
   * 16:9
   */
  aspectRatio?: string;
  /**
   * @remarks
   * The idempotency token. It can contain up to 128 characters and cannot contain control characters. Reuse the original value when retrying. Even if other parameters change, the same token still returns the job ID of the first submission. Use a new value when creating a new job.
   * 
   * @example
   * e82480b0-a497-4c8c-a156-a96f44484ee1
   */
  clientToken?: string;
  /**
   * @remarks
   * The duration of the original video, in seconds. The HappyWan series supports 2 to 45 seconds, and the Wan 3.0 series supports 2 to 30 seconds. The specific value range and default value depend on the selected model and generation method.
   * 
   * @example
   * 5
   */
  duration?: number;
  /**
   * @remarks
   * The list of input materials. Do not pass this parameter for text_to_video. Pass one first-frame image for image_to_video. Pass one first-frame image and one last-frame image for first_last_frame. Pass 1 to 20 reference materials in total for reference_to_video. The maximum number of each type depends on the model.
   */
  inputAssets?: SubmitAiGenerationWithSuperResolutionJobRequestInputAssets[];
  /**
   * @remarks
   * The generation parameters for the original video. The HappyWan series supports EnableAudio and Watermark. The Wan 3.0 series also supports Seed and PromptExtend.
   */
  jobParams?: SubmitAiGenerationWithSuperResolutionJobRequestJobParams;
  /**
   * @remarks
   * The generation method for the original video. Provide the corresponding InputAssets materials based on the selected method.
   * 
   * This parameter is required.
   * 
   * @example
   * image_to_video
   */
  jobType?: string;
  /**
   * @remarks
   * The model used to generate the original video. Valid values: happywan, happywan-prime, wan3.0-video, and wan3.0-video-prime. The available models and their supported generation methods depend on the current environment.
   * 
   * This parameter is required.
   * 
   * @example
   * wan3.0-video-prime
   */
  model?: string;
  /**
   * @remarks
   * The prompt used to generate the video. It cannot be entirely blank and can contain up to 10,000 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * A blue paper boat drifts slowly on the water surface, with the camera moving steadily forward
   */
  prompt?: string;
  /**
   * @remarks
   * The resolution of the original video. Valid values: 480P, 720P, and 1080P. If omitted, the default value for the selected model and generation method is used.
   * 
   * @example
   * 720P
   */
  resolution?: string;
  /**
   * @remarks
   * The parameters for performing super-resolution on the generated video. TargetResolution must be specified.
   * 
   * This parameter is required.
   */
  superResolution?: SubmitAiGenerationWithSuperResolutionJobRequestSuperResolution;
  static names(): { [key: string]: string } {
    return {
      aspectRatio: 'AspectRatio',
      clientToken: 'ClientToken',
      duration: 'Duration',
      inputAssets: 'InputAssets',
      jobParams: 'JobParams',
      jobType: 'JobType',
      model: 'Model',
      prompt: 'Prompt',
      resolution: 'Resolution',
      superResolution: 'SuperResolution',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aspectRatio: 'string',
      clientToken: 'string',
      duration: 'number',
      inputAssets: { 'type': 'array', 'itemType': SubmitAiGenerationWithSuperResolutionJobRequestInputAssets },
      jobParams: SubmitAiGenerationWithSuperResolutionJobRequestJobParams,
      jobType: 'string',
      model: 'string',
      prompt: 'string',
      resolution: 'string',
      superResolution: SubmitAiGenerationWithSuperResolutionJobRequestSuperResolution,
    };
  }

  validate() {
    if(Array.isArray(this.inputAssets)) {
      $dara.Model.validateArray(this.inputAssets);
    }
    if(this.jobParams && typeof (this.jobParams as any).validate === 'function') {
      (this.jobParams as any).validate();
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

