// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitImageGenerationJobRequest extends $dara.Model {
  /**
   * @remarks
   * The aspect ratio. Valid values: 16:9 (default), 9:16, 4:3, 3:4, 1:1, and 21:9.
   * 
   * @example
   * 4:3
   */
  aspectRatio?: string;
  /**
   * @remarks
   * The idempotency parameter. A unique, case-sensitive, 32-character random string. It ensures that the request is completed no more than once, preventing duplicate operations caused by multiple retries.
   * 
   * @example
   * ****3e761e9d11edba640c42a1b7****
   */
  clientToken?: string;
  /**
   * @remarks
   * The task input. This parameter is required and must be a JSON string that contains the following fields:
   * - Prompt: the prompt. Data type: String. Required.
   * - Medias: the list of media files. Required when the task type is `image_to_image`. You can specify up to 9 media files.
   * > The Media structure contains the following fields: Type, the media type. Data type: String. Valid value: image. URL, the download URL of the media file. Data type: String. MediaId, the media asset ID. Data type: String.
   * >
   * 
   * @example
   * {"Prompt":"xxx","Medias":[{"Type":"image","URL":"http://test.oss-cn-shanghai.aliyuncs.com/test.png"}]}
   */
  input?: string;
  /**
   * @remarks
   * The feature parameters of the task. Must be a JSON string that contains the following fields:
   * - PromptExtend: specifies whether to optimize the prompt. Data type: Boolean. Valid values: `true` and `false`.
   * - PromptExtendMode: the prompt optimization mode. Valid values: `direct` (default) and `agent` (supported for text-to-image).
   * 
   * @example
   * {}
   */
  jobParameters?: string;
  /**
   * @remarks
   * The type of the generation task. This parameter is required. Valid values:
   * - text_to_image: text-to-image
   * - image_to_image: image-to-image
   * 
   * @example
   * text_to_image
   */
  jobType?: string;
  /**
   * @remarks
   * The name of the model. This parameter is required. Valid values:
   * - Wonder-Image-2.5-Pro
   * - Wonder-Image-2.5-Fast
   * - Wonder-Image-2
   * 
   * @example
   * Wonder-Image-2
   */
  model?: string;
  /**
   * @remarks
   * The number of images to generate. Valid values: 1 to 4. Default value: 1.
   * 
   * @example
   * 1
   */
  n?: string;
  /**
   * @remarks
   * The resolution. Valid values: 1K (default), 2K, and 4K.
   * 
   * @example
   * 720P
   */
  resolution?: string;
  /**
   * @remarks
   * The scene. Valid values:
   * - general
   * 
   * @example
   * general
   */
  scene?: string;
  /**
   * @remarks
   * The custom business data in JSON format.
   * 
   * @example
   * {"env":"prd"}
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      aspectRatio: 'AspectRatio',
      clientToken: 'ClientToken',
      input: 'Input',
      jobParameters: 'JobParameters',
      jobType: 'JobType',
      model: 'Model',
      n: 'N',
      resolution: 'Resolution',
      scene: 'Scene',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aspectRatio: 'string',
      clientToken: 'string',
      input: 'string',
      jobParameters: 'string',
      jobType: 'string',
      model: 'string',
      n: 'string',
      resolution: 'string',
      scene: 'string',
      userData: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

