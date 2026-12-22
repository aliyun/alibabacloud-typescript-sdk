// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateVideoTaskRequestInputMedia extends $dara.Model {
  /**
   * @remarks
   * The purpose of the media. Valid values: first_frame (first frame image), last_frame (last frame image), reference_image (reference image), reference_video (reference video), and reference_audio (reference audio).
   * 
   * @example
   * first_frame
   */
  type?: string;
  /**
   * @remarks
   * The public HTTP or HTTPS URL of the reference media. The file content must match the media purpose specified by type.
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
   * The list of reference media. For each item, use type to specify the media purpose and url to specify the file address. This parameter can be omitted when using text-only generation.
   */
  media?: CreateVideoTaskRequestInputMedia[];
  /**
   * @remarks
   * The description of the desired scene, action, or camera shot to generate. This parameter is required when no reference media is provided.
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
   * Specifies whether to add an AI watermark to the output video. Set this parameter to true to enable the feature, or set it to false or leave it empty to disable the feature. This feature can be enabled simultaneously with brandWatermark.
   * 
   * @example
   * true
   */
  aiWatermark?: boolean;
  /**
   * @remarks
   * Specifies whether to generate audio. Default value: true. A value of true indicates that audio is generated, and a value of false indicates that audio is not generated.
   * 
   * @example
   * true
   */
  audio?: boolean;
  /**
   * @remarks
   * Specifies whether to add a brand watermark to the output video. Set this parameter to true to enable the feature, or set it to false or leave it empty to disable the feature. This feature can be enabled simultaneously with aiWatermark.
   * 
   * @example
   * true
   */
  brandWatermark?: boolean;
  /**
   * @remarks
   * The video duration in seconds. For c_qwen_video, c_qwen_video_lite, and c_qwen_video_turbo, valid values are integers from 2 to 30, and the default value is 5. For c_qwen_video_1.0 and c_qwen_video_turbo_1.0, valid values are integers from 2 to 45, and the default value is -1. For all models, you can set this parameter to -1 to enable smart duration.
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
   * The output resolution. Default value: 1080P. c_qwen_video_lite supports 720P and 1080P. Other models support 480P, 720P, and 1080P.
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
   * The random seed. Valid values are integers from 0 to 2147483647.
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
   * The video generation input. You must provide at least one of the text prompt (prompt) or the reference media (media). You can also provide both.
   * 
   * This parameter is required.
   */
  input?: CreateVideoTaskRequestInput;
  /**
   * @remarks
   * The required model name. Valid values: c_qwen_video, c_qwen_video_lite, c_qwen_video_turbo, c_qwen_video_1.0, and c_qwen_video_turbo_1.0.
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

