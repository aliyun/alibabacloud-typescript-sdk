// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateWatermarkEmbedTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The reserved idempotency field. This field is not supported yet. Passing this field does not cause an error, but it does not produce an idempotency effect.
   * 
   * @example
   * 5A2CFF0E-5718-45B5-9D4D-70B3FF3898
   */
  clientToken?: string;
  /**
   * @remarks
   * The file type. Valid values: image, video, and audio. The value must match the actual file type. When the input is audio, the output is always in WAV format.
   * 
   * This parameter is required.
   * 
   * @example
   * video
   */
  fileType?: string;
  /**
   * @remarks
   * The URL must be publicly accessible. **Provide a presigned URL of an Alibaba Cloud OSS object in the same region as the called site (Hangzhou site -> regions in the Chinese mainland, Singapore site -> ap-southeast-1).** For more information, see the request description.
   * 
   * @example
   * https://example.com/demo.mp4
   */
  fileUrl?: string;
  /**
   * @remarks
   * The embedding strength. Valid values: integers from 0 to 3. A higher strength indicates better robustness but lower visual quality.
   * 
   * This parameter is required.
   * 
   * @example
   * "1"
   */
  level?: string;
  /**
   * @remarks
   * The extended parameters in the "key:value" string format.
   * Supported keys:
   * * embed_frame_step (integer ≥ 1): the frame sampling interval. A value of N indicates that a watermark is embedded in one out of every N frames. The default value is 1, which means watermarks are embedded in all frames.
   * 
   * Precautions:
   * 
   * 1. embed_frame_step is valid only for videos. If this key is passed for non-video files, an InvalidParam error is reported.
   * 2. Unknown keys are ignored. If the key-value format is invalid, an InvalidParam error is reported. This parameter is not required for extraction.
   * 
   * @example
   * "embed_frame_step:2"
   */
  reserved?: string;
  /**
   * @remarks
   * The watermark content. The embedded output can be used by the extraction operation to restore this text.
   * 
   * This parameter is required.
   * 
   * @example
   * wm-e2e-85970647
   */
  watermarkContent?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      fileType: 'FileType',
      fileUrl: 'FileUrl',
      level: 'Level',
      reserved: 'Reserved',
      watermarkContent: 'WatermarkContent',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      fileType: 'string',
      fileUrl: 'string',
      level: 'string',
      reserved: 'string',
      watermarkContent: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

