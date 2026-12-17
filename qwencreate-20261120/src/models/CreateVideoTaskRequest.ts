// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateVideoTaskRequestInputMedia extends $dara.Model {
  /**
   * @remarks
   * The purpose of the material. Valid values: first_frame for the first frame image, last_frame for the last frame image, reference_image for the reference image, reference_video for the reference video, and reference_audio for the reference audio.
   * 
   * @example
   * first_frame
   */
  type?: string;
  /**
   * @remarks
   * The public HTTP or HTTPS URL of the reference material. The file content must match the material purpose specified by type.
   * 
   * @example
   * https://example.com/product.jpg
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      type: 'type',
      url: 'url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      type: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateVideoTaskRequestInput extends $dara.Model {
  /**
   * @remarks
   * The list of reference materials. For each item, use type to specify the material purpose and url to specify the file address. This parameter can be omitted when only text generation is used.
   */
  media?: CreateVideoTaskRequestInputMedia[];
  /**
   * @remarks
   * The description of the desired scenes, actions, or shots to generate. The maximum length is 5,000 characters. This parameter is required when no reference material is provided.
   * 
   * @example
   * Showcase product appearance
   */
  prompt?: string;
  static names(): { [key: string]: string } {
    return {
      media: 'media',
      prompt: 'prompt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      media: { 'type': 'array', 'itemType': CreateVideoTaskRequestInputMedia },
      prompt: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.media)) {
      $dara.Model.validateArray(this.media);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateVideoTaskRequestParameters extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to add an AI watermark to the output video. Set this parameter to true to enable the feature, or set it to false or leave it empty to disable the feature. This feature can be enabled together with brandWatermark.
   * 
   * @example
   * true
   */
  aiWatermark?: boolean;
  /**
   * @remarks
   * Specifies whether to generate audio. Default value: true. A value of true indicates that audio is generated. A value of false indicates that audio is not generated.
   * 
   * @example
   * true
   */
  audio?: boolean;
  /**
   * @remarks
   * Specifies whether to add a brand watermark to the output video. Set this parameter to true to enable the feature, or set it to false or leave it empty to disable the feature. This feature can be enabled together with aiWatermark.
   * 
   * @example
   * true
   */
  brandWatermark?: boolean;
  /**
   * @remarks
   * The target video duration in seconds. Default value: 5. You can specify an integer from 2 to 30, or specify -1 to let the model determine the duration.
   * 
   * @example
   * 5
   */
  duration?: number;
  /**
   * @remarks
   * The video output format. Valid values: mp4 and mov. This parameter is supported only by c_qwen_video_1.0 and c_qwen_video_turbo_1.0.
   * 
   * @example
   * mp4
   */
  outputFormat?: string;
  /**
   * @remarks
   * The video aspect ratio. Valid values: adaptive, 16:9, 9:16, 4:3, 3:4, and 1:1. c_qwen_video_1.0 and c_qwen_video_turbo_1.0 also support 21:9.
   * 
   * @example
   * 16:9
   */
  ratio?: string;
  /**
   * @remarks
   * The reference task type. Valid values: auto (default), reference (reference generation), edit (editing), and extend (extension). This parameter is supported only by c_qwen_video_1.0 and c_qwen_video_turbo_1.0.
   * 
   * @example
   * auto
   */
  referenceTaskType?: string;
  /**
   * @remarks
   * The target video resolution. This parameter is required by the server. c_qwen_video and c_qwen_video_turbo support 480P, 720P, and 1080P. c_qwen_video_lite supports 720P and 1080P.
   * 
   * @example
   * 720P
   */
  resolution?: string;
  /**
   * @remarks
   * Specifies whether to return the last frame image. Default value: false. This parameter is supported only by c_qwen_video_1.0 and c_qwen_video_turbo_1.0.
   * 
   * @example
   * true
   */
  returnLastFrame?: boolean;
  /**
   * @remarks
   * The random seed. Valid values: integers from 0 to 2147483647.
   * 
   * @example
   * 42
   */
  seed?: number;
  static names(): { [key: string]: string } {
    return {
      aiWatermark: 'aiWatermark',
      audio: 'audio',
      brandWatermark: 'brandWatermark',
      duration: 'duration',
      outputFormat: 'outputFormat',
      ratio: 'ratio',
      referenceTaskType: 'referenceTaskType',
      resolution: 'resolution',
      returnLastFrame: 'returnLastFrame',
      seed: 'seed',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aiWatermark: 'boolean',
      audio: 'boolean',
      brandWatermark: 'boolean',
      duration: 'number',
      outputFormat: 'string',
      ratio: 'string',
      referenceTaskType: 'string',
      resolution: 'string',
      returnLastFrame: 'boolean',
      seed: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateVideoTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The input for video generation. You must provide at least one of the text prompt and the reference material, or provide both.
   * 
   * This parameter is required.
   */
  input?: CreateVideoTaskRequestInput;
  /**
   * @remarks
   * The identifier of the video generation model. Valid values: c_qwen_video, c_qwen_video_lite, and c_qwen_video_turbo. You must also specify parameters.resolution.
   * 
   * This parameter is required.
   * 
   * @example
   * c_qwen_video
   */
  model?: string;
  /**
   * @remarks
   * The optional video generation parameters used to set the target duration and the resolution supported by the model.
   */
  parameters?: CreateVideoTaskRequestParameters;
  static names(): { [key: string]: string } {
    return {
      input: 'input',
      model: 'model',
      parameters: 'parameters',
    };
  }

  static types(): { [key: string]: any } {
    return {
      input: CreateVideoTaskRequestInput,
      model: 'string',
      parameters: CreateVideoTaskRequestParameters,
    };
  }

  validate() {
    if(this.input && typeof (this.input as any).validate === 'function') {
      (this.input as any).validate();
    }
    if(this.parameters && typeof (this.parameters as any).validate === 'function') {
      (this.parameters as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

