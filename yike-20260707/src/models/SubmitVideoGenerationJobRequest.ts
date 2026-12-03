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
   * The idempotency parameter. A unique, case-sensitive, 32-character random string used to ensure that the request is completed only once and to avoid duplicate operations caused by multiple retries.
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
   * - Prompt: String. Required. The prompt.
   * - Medias: The media list.
   *   - When JobType is set to image_to_video, this field is required and only one media file is needed.
   *   - When JobType is set to first_last_frame, this field is required and exactly two media files are needed.
   *   - When JobType is set to reference_to_video, this field is required and up to 9 media files are supported (Wonder-Pro and Wonder-Standard: up to 15; Wonder-Ultra: up to 50; Wonder-Ultra: up to 20).
   * The Media structure contains the following fields: Type (String, the media type, valid values are image, video, and audio), URL (String, the download URL of the media), and MediaId (String, the media asset ID).
   * 
   * @example
   * {"Prompt":"Image 1 is on the basketball court, and Image 2 performs a slam dunk","Medias":[{"Type":"image","Url":"https://xxx/xxx.jpg"},{"Type":"image","Url":"https://xxx/xxx.jpg"}]}
   */
  input?: string;
  /**
   * @remarks
   * The job feature parameters. A JSON string that contains the following fields:
   * - EnableAudio: Boolean. Optional. Specifies whether to output audio. Valid values: true and false.
   * - Watermark: Boolean. Optional. Specifies whether to include a watermark. Valid values: true (the video contains an "AI-generated" watermark in the lower-right corner) and false (the generated video does not contain a watermark).
   * - PostProcessing: Object. The post-processing feature switch. It contains EnableSubtitleRemoval (Boolean, true to enable subtitle removal, and false to disable it).
   * - OutputFormat: String. Optional. Valid values: mov and mp4 (valid only for Wonder-Ultra and Wonder-Ultra-Flash).
   * 
   * @example
   * {}
   */
  jobParameters?: string;
  /**
   * @remarks
   * The job type. Required. Valid values:
   * - text_to_video: Text-to-video.
   * - image_to_video: Image-to-video.
   * - first_last_frame: First-and-last-frame-to-video.
   * - reference_to_video: Reference-to-video.
   * - video_extend: Video extension (valid only for Wonder-Ultra and Wonder-Ultra-Flash).
   * - video_edit: Video editing (valid only for Wonder-Ultra and Wonder-Ultra-Flash).
   * 
   * @example
   * text_to_video
   */
  jobType?: string;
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
   * The output configuration JSON string. OssUri is the optional Object Storage Service (OSS) output directory for the customer. If not specified, a signed URL for the service-generated artifact is returned.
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
   * The scene type. Currently, only general is supported.
   * 
   * @example
   * general
   */
  scene?: string;
  /**
   * @remarks
   * The user-defined parameters. A JSON-formatted string that is returned as-is in the callback result. The system reserved field NotifyAddress specifies the callback URL. The system calls back this URL after the task is completed.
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

