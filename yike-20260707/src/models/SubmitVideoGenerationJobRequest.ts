// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitVideoGenerationJobRequest extends $dara.Model {
  /**
   * @remarks
   * The aspect ratio. Valid values: 16:9 (default), 9:16, 4:3, 3:4, 1:1, 21:9, and adaptive.
   * - Wonder-Select-*: adaptive is available only for video_edit and video_extend.
   * - kling-4.5-preview: This parameter can be set only for text-to-video tasks.
   * 
   * @example
   * 9:16
   */
  aspectRatio?: string;
  /**
   * @remarks
   * The idempotency parameter. A unique, case-sensitive, 32-character random string. This parameter ensures that the request is completed only once and prevents duplicate operations caused by multiple retries.
   * 
   * @example
   * ****3e761e9d11edba640c42a1b7****
   */
  clientToken?: string;
  /**
   * @remarks
   * The output duration. Valid values: 4 to 15 seconds. Default value: 5 seconds.
   * - video_edit: Only -1 (adaptive) can be specified.
   * - Wonder-Ultra-*: Supports 4 to 30 seconds.
   * - Wonder-Select-*: Supports 2 to 45 seconds.
   * - kling-4.5-preview: Supports 3 to 45 seconds.
   * 
   * @example
   * 5
   */
  duration?: string;
  /**
   * @remarks
   * The task input. Required. A JSON string that contains the following fields:
   * - Prompt: String. Required. The prompt.
   *   - For the Wonder-Select series, this field is required only for text-to-video tasks and optional for other tasks.
   *   - For kling-4.5-preview, this field is required only for text-to-video tasks and optional for other tasks.
   * - Medias: The media list.
   *   - When JobType is set to image_to_video, this field is required and only one media file is needed.
   *   - When JobType is set to first_last_frame, this field is required and exactly two media files are needed.
   *   - When JobType is set to last_frame, this field is required and only one media file is needed.
   *   - When JobType is set to reference_to_video, this field is required. A maximum of 9 media files are supported. For Wonder-Pro and Wonder-Standard, a maximum of 15 files are supported. For Wonder-Ultra, a maximum of 50 files are supported. For Wonder-Ultra-Flash, a maximum of 20 files are supported. For Wonder-Select-*, at least 1 file is required, with a maximum of 50 images, 10 videos, and 10 audio files. The duration of a single video must be between 2 and 45 seconds.
   * > The Media structure contains the following fields: Type, the media type, String. Valid values: image, video, and audio. URL, the media download URL, String. MediaId, the media asset ID, String.
   * >
   * 
   * @example
   * {"Prompt":"Image 1 is on the basketball court, using Image 2 to perform a slam dunk","Medias":[{"Type":"image","Url":"https://xxx/xxx.jpg"},{"Type":"image","Url":"https://xxx/xxx.jpg"}]}
   */
  input?: string;
  /**
   * @remarks
   * The task feature parameters. A JSON string that contains the following fields:
   * - EnableAudio: Bool. Optional. Specifies whether to output audio. Valid values: true and false.
   *   - kling-4.5-preview does not support the EnableAudio parameter.
   * - Watermark: Bool. Optional. Specifies whether to include a watermark. Valid values: true (the generated video contains an "AI-generated" watermark in the lower-right corner) and false (the generated video does not contain a watermark).
   * - OutputFormat: String. Optional. The output format. Valid values: mov and mp4. Valid only for Wonder-Ultra-* and Wonder-Select-*.
   * - ReturnLastFrame: Bool. Optional. Specifies whether to return the last frame. Valid values: true and false. Valid only for the Wonder series.
   * 
   * @example
   * {}
   */
  jobParameters?: string;
  /**
   * @remarks
   * The task type. Required. Valid values:
   * - text_to_video: Text-to-video.
   * - image_to_video: Image-to-video.
   * - first_last_frame: First and last frame-to-video.
   * - reference_to_video: Reference-to-video.
   * - video_extend: Video extension. Valid only for Wonder-Ultra-* and Wonder-Select-*.
   * - video_edit: Video editing. Valid only for Wonder-Ultra-* and Wonder-Select-*.
   * - last_frame: Last frame-to-video. Valid only for Wonder-Select-*.
   * - auto: All-purpose reference model. Valid only for Wonder-Select-*.
   * - draft_to_master: Draft-to-master. The Model parameter is not required.
   * 
   * @example
   * text_to_video
   */
  jobType?: string;
  /**
   * @remarks
   * The media processing configuration. A JSON string that contains the following fields:
   * - EnableSubtitleRemoval: Bool. Specifies whether to remove subtitles. Valid values: true and false (default).
   * - EnableAudioRemoval: Array. Specifies whether to remove unexpected audio effects. Valid values: empty or `[]` (no processing), `["bgm"]` (remove background music), and `["sfx"]` (remove sound effects).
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
   * - Wonder-Select-Standard
   * - Wonder-Select-Prime
   * - kling-4.5-preview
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
   * The output configuration JSON string. OssUri is the optional Object Storage Service (OSS) output directory of the customer. If this parameter is not specified, a signed URL for the service-generated artifact is returned.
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
   * **Note:** kling-4.5-preview supports only 480P and 1080P. The default value is 1080P.
   * 
   * @example
   * 720P
   */
  resolution?: string;
  /**
   * @remarks
   * The scene type. Valid values: general.
   * 
   * @example
   * general
   */
  scene?: string;
  /**
   * @remarks
   * The custom user parameters. A JSON string. The callback result returns this parameter as is. The system reserves the NotifyAddress field, which is the callback URL. A callback is triggered after the task is completed.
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

