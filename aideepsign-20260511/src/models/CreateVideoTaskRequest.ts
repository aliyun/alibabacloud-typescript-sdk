// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class CreateVideoTaskRequestMedia extends $dara.Model {
  /**
   * @remarks
   * The type of the 1st media asset. Valid values: first_frame, last_frame, reference_image, reference_video, reference_audio, file, and link.
   * 
   * @example
   * JPEG
   */
  type?: string;
  /**
   * @remarks
   * The URL of the 1st media asset. You can specify a public HTTP or HTTPS URL, a temporary oss:// URL, or inline data in the data:{mime};base64,... format.
   * 
   * @example
   * Image URL
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      type: 'Type',
      url: 'Url',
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

export class CreateVideoTaskRequest extends $dara.Model {
  media?: CreateVideoTaskRequestMedia[];
  /**
   * @remarks
   * Specifies whether to include an audio track. Default value: true.
   * 
   * @example
   * true
   */
  audio?: boolean;
  /**
   * @remarks
   * The idempotency parameter.
   * 
   * @example
   * f47ac10b-58cc-4372-a567-0e02b2c3d479
   */
  clientToken?: string;
  /**
   * @remarks
   * The video duration in seconds. Valid values: an integer from 2 to 30, -1 for intelligent duration, and 0. If you set this parameter to 0, the server uses the default value of 5 seconds.
   * 
   * @example
   * 2
   */
  duration?: number;
  /**
   * @remarks
   * The name of the model. Valid values: wan3.0-video (default) and wan3.0-video-prime (high-speed version).
   * 
   * @example
   * wan3.0-video
   */
  model?: string;
  /**
   * @remarks
   * The prompt for the video description. Either this parameter or Media is required. For text-to-video generation, only Prompt is required.
   * 
   * @example
   * A meeting room full of cats
   */
  prompt?: string;
  /**
   * @remarks
   * Specifies whether to enable intelligent prompt rewriting. Default value: true.
   * 
   * @example
   * true
   */
  promptExtend?: boolean;
  /**
   * @remarks
   * The aspect ratio. Valid values: adaptive, 16:9, 4:3, 1:1, 3:4, and 9:16. Default value: adaptive.
   * 
   * @example
   * adaptive
   */
  ratio?: string;
  /**
   * @remarks
   * The video resolution. Valid values: 1080P, 720P, and 480P. Default value: 1080P.
   * 
   * @example
   * 1080P
   */
  resolution?: string;
  /**
   * @remarks
   * The random seed. Valid values: -1 for a random seed, or an integer from 0 to 2147483647. If you set this parameter to 0, the server uses a random seed by default.
   * 
   * @example
   * 42
   */
  seed?: number;
  /**
   * @remarks
   * Specifies whether to add a Model Studio watermark. Default value: false.
   * 
   * @example
   * false
   */
  watermark?: boolean;
  static names(): { [key: string]: string } {
    return {
      media: 'Media',
      audio: 'Audio',
      clientToken: 'ClientToken',
      duration: 'Duration',
      model: 'Model',
      prompt: 'Prompt',
      promptExtend: 'PromptExtend',
      ratio: 'Ratio',
      resolution: 'Resolution',
      seed: 'Seed',
      watermark: 'Watermark',
    };
  }

  static types(): { [key: string]: any } {
    return {
      media: { 'type': 'array', 'itemType': CreateVideoTaskRequestMedia },
      audio: 'boolean',
      clientToken: 'string',
      duration: 'number',
      model: 'string',
      prompt: 'string',
      promptExtend: 'boolean',
      ratio: 'string',
      resolution: 'string',
      seed: 'number',
      watermark: 'boolean',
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

