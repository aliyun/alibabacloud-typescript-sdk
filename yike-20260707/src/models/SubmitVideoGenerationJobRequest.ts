// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitVideoGenerationJobRequest extends $dara.Model {
  /**
   * @remarks
   * The aspect ratio. Valid values: 16:9 (default), 9:16, 4:3, 3:4, 1:1, 21:9, and adaptive. For Wonder-Select-*, adaptive is available only for video_edit and video_extend.
   * 
   * @example
   * 9:16
   */
  aspectRatio?: string;
  /**
   * @remarks
   * The idempotency parameter. A unique, case-sensitive, 32-character random string. This parameter ensures that the request is completed only once, preventing duplicate operations caused by multiple retries.
   * 
   * @example
   * ****3e761e9d11edba640c42a1b7****
   */
  clientToken?: string;
  /**
   * @remarks
   * The output duration. Valid values: 4 to 15 seconds. Default value: 5s.
   * - For the video_edit type, only -1 (adaptive) can be specified.
   * - For Wonder-Ultra-* models, the supported duration is 4 to 30 seconds.
   * - For Wonder-Select-* models, the supported duration is 2 to 45 seconds.
   * 
   * @example
   * 5
   */
  duration?: string;
  /**
   * @remarks
   * The task input. Required. A JSON string that contains the following fields:
   * - Prompt: String. Required. The prompt. For the Wonder-Select series, this field is required only for text-to-video and is optional for other job types.
   * - Medias: The media list.
   *   - When JobType is set to image_to_video, this field is required and only one media file is needed.
   *   - When JobType is set to first_last_frame, this field is required and exactly two media files are needed.
   *   - When JobType is set to last_frame, this field is required and only one media file is needed.
   *   - When JobType is set to reference_to_video, this field is required. The maximum number of media files is 9 (up to 15 for Wonder-Pro and Wonder-Standard, up to 50 for Wonder-Ultra, up to 20 for Wonder-Ultra-Flash, and at least 1 for Wonder-Select-* with up to 50 images, 10 videos, and 10 audio files. The duration of a single video must be between 2 and 45 seconds).
   * > The Media structure contains the following fields: Type, the media type. String. Valid values: `image`, `video`, and `audio`. URL, the media download URL. String. MediaId, the media asset ID. String.
   * >
   * 
   * @example
   * {"Prompt":"Image 1 is on the basketball court, using Image 2 to perform a slam dunk","Medias":[{"Type":"image","Url":"https://xxx/xxx.jpg"},{"Type":"image","Url":"https://xxx/xxx.jpg"}]}
   */
  input?: string;
  /**
   * @remarks
   * The job feature parameters. A JSON string that contains the following fields:
   * - EnableAudio: Boolean. Optional. Specifies whether to output audio. Valid values: true (yes) and false (no).
   * - Watermark: Boolean. Optional. Specifies whether to include a watermark. Valid values: true (includes an "AI-generated" watermark in the bottom right corner of the video) and false (no watermark).
   * - OutputFormat: String. Optional. Valid values: mov and mp4. Valid only for Wonder-Ultra-* and Wonder-Select-*.
   * - ReturnLastFrame: Boolean. Optional. Specifies whether to return the last frame. Valid values: true (yes) and false (no). Valid only for the Wonder series.
   * 
   * @example
   * {}
   */
  jobParameters?: string;
  /**
   * @remarks
   * The job type. Required. Valid values:
   * - text_to_video: text-to-video
   * - image_to_video: image-to-video
   * - first_last_frame: first and last frame-to-video
   * - reference_to_video: reference-to-video
   * - video_extend: video extension (valid only for Wonder-Ultra-* and Wonder-Select-*)
   * - video_edit: video editing (valid only for Wonder-Ultra-* and Wonder-Select-*)
   * - last_frame: last frame-to-video (valid only for Wonder-Select-*)
   * - auto: all-purpose reference model (valid only for Wonder-Select-*)
   * 
   * @example
   * text_to_video
   */
  jobType?: string;
  /**
   * @remarks
   * The media processing configuration. A JSON string that contains the following fields:
   * - EnableSubtitleRemoval: Boolean. Specifies whether to remove subtitles. Valid values: true (yes) and false (no, default).
   * - EnableAudioRemoval: Array. Specifies whether to remove unexpected audio effects. Valid values: empty or `[]` (no processing), `["bgm"]` (remove background music), and `["sfx"]` (remove sound effects).
   * - EnableVideoEnhanced: Boolean. Specifies whether to enable image enhancement. Valid values: true (yes) and false (no, default). Valid only for Wonder-Select-*.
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
   * The output configuration JSON string. OssUri is the optional customer OSS output directory. If not specified, a signed URL for the service-generated artifact is returned.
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
   * The scene type. Enumerated type. Currently, only `general` is supported.
   * 
   * @example
   * general
   */
  scene?: string;
  /**
   * @remarks
   * The user-defined parameters. A JSON string that is returned as-is in the callback result. The system reserved field NotifyAddress specifies the callback URL. The system calls back this URL after the task is completed.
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

