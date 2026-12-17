// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitAiGenerationWithSuperResolutionJobShrinkRequest extends $dara.Model {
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
  inputAssetsShrink?: string;
  /**
   * @remarks
   * The generation parameters for the original video. The HappyWan series supports EnableAudio and Watermark. The Wan 3.0 series also supports Seed and PromptExtend.
   */
  jobParamsShrink?: string;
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
  superResolutionShrink?: string;
  static names(): { [key: string]: string } {
    return {
      aspectRatio: 'AspectRatio',
      clientToken: 'ClientToken',
      duration: 'Duration',
      inputAssetsShrink: 'InputAssets',
      jobParamsShrink: 'JobParams',
      jobType: 'JobType',
      model: 'Model',
      prompt: 'Prompt',
      resolution: 'Resolution',
      superResolutionShrink: 'SuperResolution',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aspectRatio: 'string',
      clientToken: 'string',
      duration: 'number',
      inputAssetsShrink: 'string',
      jobParamsShrink: 'string',
      jobType: 'string',
      model: 'string',
      prompt: 'string',
      resolution: 'string',
      superResolutionShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

