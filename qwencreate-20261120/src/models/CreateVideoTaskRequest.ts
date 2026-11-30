// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateVideoTaskRequestInputMedia extends $dara.Model {
  /**
   * @remarks
   * The purpose of the media. Valid values: `first_frame` for the first frame image, `last_frame` for the last frame image, `reference_image` for the reference image, `reference_video` for the reference video, and `reference_audio` for the reference audio.
   * 
   * @example
   * first_frame
   */
  type?: string;
  /**
   * @remarks
   * The public HTTP or HTTPS URL of the reference media item. The file content must match the media purpose specified by the type parameter.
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
   * The list of reference media. For each item, use the type parameter to specify the media purpose and the url parameter to specify the file address. This parameter can be omitted when using text-only generation.
   */
  media?: CreateVideoTaskRequestInputMedia[];
  /**
   * @remarks
   * The description of the desired scenes, actions, or shots to generate. The maximum length is 5,000 characters. This parameter is required if no reference media is provided.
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
   * Specifies whether to add an AI watermark to the output video. Set to `true` to enable, or set to `false` or omit to disable. This can be enabled simultaneously with brandWatermark.
   * 
   * @example
   * true
   */
  aiWatermark?: boolean;
  /**
   * @remarks
   * Specifies whether to add a brand watermark to the output video. Set to `true` to enable, or set to `false` or omit to disable. This can be enabled simultaneously with aiWatermark.
   * 
   * @example
   * true
   */
  brandWatermark?: boolean;
  /**
   * @remarks
   * The target video duration in seconds. Default value: 5. You can specify an integer from 2 to 30, or specify `-1` to let the model determine the duration.
   * 
   * @example
   * 5
   */
  duration?: number;
  /**
   * @remarks
   * The target video resolution. This parameter is required by the server. `c_qwen_video` and `c_qwen_video_turbo` support `480P`, `720P`, and `1080P`. `c_qwen_video_lite` supports `720P` and `1080P`.
   * 
   * @example
   * 720P
   */
  resolution?: string;
  static names(): { [key: string]: string } {
    return {
      aiWatermark: 'aiWatermark',
      brandWatermark: 'brandWatermark',
      duration: 'duration',
      resolution: 'resolution',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aiWatermark: 'boolean',
      brandWatermark: 'boolean',
      duration: 'number',
      resolution: 'string',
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
   * The input for video generation. You must provide at least the prompt parameter, the media parameter, or both.
   * 
   * This parameter is required.
   */
  input?: CreateVideoTaskRequestInput;
  /**
   * @remarks
   * The identifier of the video generation model. Valid values: `c_qwen_video`, `c_qwen_video_lite`, and `c_qwen_video_turbo`. You must also specify parameters.resolution.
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

