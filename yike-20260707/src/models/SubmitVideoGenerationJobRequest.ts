// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitVideoGenerationJobRequest extends $dara.Model {
  /**
   * @remarks
   * The aspect ratio. Valid values: 16:9 (default), 9:16, 4:3, 3:4, and 1:1.
   * 
   * @example
   * 9:16
   */
  aspectRatio?: string;
  /**
   * @remarks
   * The idempotency parameter. A unique, case-sensitive, 32-character random string. This parameter ensures that the request is completed no more than once, preventing duplicate operations caused by multiple retries.
   * 
   * @example
   * ****3e761e9d11edba640c42a1b7****
   */
  clientToken?: string;
  /**
   * @remarks
   * The output duration. Valid values: 4 to 30 seconds. Default value: 5 seconds.
   * 
   * @example
   * 5
   */
  duration?: string;
  /**
   * @remarks
   * The task input. Required. A JSON string that contains the following fields:
   * - Prompt: string. Required. The prompt.
   * - Medias: The media list.
   *   - When JobType is set to image_to_video, this parameter is required and only one media item is needed.
   *   - When JobType is set to first_last_frame, this parameter is required and exactly two media items are needed.
   *   - When JobType is set to reference_to_video, this parameter is required and up to 9 media items are allowed (Wonder-Pro/Wonder-Standard: up to 15; Wonder-Ultra: up to 50; Wonder-Ultra: up to 20).
   * > The Media structure contains the following fields: Type, the media type, string, valid values are `image`, `video`, and `audio`; URL, the media download URL, string; MediaId, the media asset ID, string.
   * >
   * 
   * @example
   * {"Prompt":"Image 1 is on a basketball court, and Image 2 performs a slam dunk","Medias":[{"Type":"image","Url":"https://xxx/xxx.jpg"},{"Type":"image","Url":"https://xxx/xxx.jpg"}]}
   */
  input?: string;
  /**
   * @remarks
   * The task feature parameters. A JSON string that contains the following fields:
   * - EnableAudio: boolean. Optional. Specifies whether to output audio. Valid values: true and false.
   * - Watermark: boolean. Optional. Specifies whether to include a watermark. Valid values: true (the generated video contains an "AI-generated" watermark in the lower-right corner) and false (the generated video does not contain a watermark).
   * - PostProcessing: object. The post-processing feature switch. This object contains the EnableSubtitleRemoval field, which is a boolean. Valid values for EnableSubtitleRemoval: true (enable subtitle removal) and false (disable subtitle removal).
   * - OutputFormat: string. Optional. The output format. Valid values: mov and mp4 (valid only for Wonder-Ultra and Wonder-Ultra-Flash).
   * 
   * @example
   * {}
   */
  jobParameters?: string;
  /**
   * @remarks
   * The task type. Required. Valid values:
   * - text_to_video: text-to-video
   * - image_to_video: image-to-video
   * - first_last_frame: video generation from first and last frames
   * - reference_to_video: reference-to-video
   * - video_extend: video extension (valid only for Wonder-Ultra and Wonder-Ultra-Flash)
   * - video_edit: video editing (valid only for Wonder-Ultra and Wonder-Ultra-Flash)
   * 
   * @example
   * text_to_video
   */
  jobType?: string;
  /**
   * @remarks
   * The media processing configuration.
   * 
   * @example
   * {"EnableSubtitleRemoval":true}
   */
  mediaProcessing?: string;
  /**
   * @remarks
   * The model name. Required. Valid values:
   * - Wonder-Ultra
   * - Wonder-Ultra-Flash
   * - Wonder-Pro
   * - Wonder-Standard
   * 
   * @example
   * Wonder-Ultra
   */
  model?: string;
  /**
   * @remarks
   * The number of outputs. Valid values: 1 to 4. Default value: 1.
   * 
   * @example
   * 1
   */
  n?: number;
  /**
   * @remarks
   * The output configuration as a JSON string. OssUri specifies the optional OSS output directory for the customer. If this parameter is not specified, a signed URL for the service-generated artifact is returned.
   * 
   * @example
   * {"OssUri":"oss://example-bucket/video-translation/output/"}
   */
  output?: string;
  /**
   * @remarks
   * The resolution. Valid values:
   * - 1080P
   * - 720P (default)
   * - 480P
   * 
   * @example
   * 720P
   */
  resolution?: string;
  /**
   * @remarks
   * The scene type. Valid values: `general`.
   * 
   * @example
   * general
   */
  scene?: string;
  /**
   * @remarks
   * The user-defined parameter. A JSON-formatted string that is returned as-is in the callback result. The system reserves the NotifyAddress field, which specifies the callback URL. The system sends a callback to this URL after the task is completed.
   * 
   * @example
   * {"NotifyAddress": "http://xxx.callback.url"}
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      aspectRatio: 'AspectRatio',
      clientToken: 'ClientToken',
      duration: 'Duration',
      input: 'Input',
      jobParameters: 'JobParameters',
      jobType: 'JobType',
      mediaProcessing: 'MediaProcessing',
      model: 'Model',
      n: 'N',
      output: 'Output',
      resolution: 'Resolution',
      scene: 'Scene',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aspectRatio: 'string',
      clientToken: 'string',
      duration: 'string',
      input: 'string',
      jobParameters: 'string',
      jobType: 'string',
      mediaProcessing: 'string',
      model: 'string',
      n: 'number',
      output: 'string',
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

