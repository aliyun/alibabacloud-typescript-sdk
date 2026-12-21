// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateWatermarkExtractTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The reserved idempotency field. This field is not supported. Passing this field does not cause an error, but it does not produce an idempotency effect.
   * 
   * @example
   * 5A2CFF0E-5718-45B5-9D4D-70B3FF3898
   */
  clientToken?: string;
  /**
   * @remarks
   * The file type. Valid values: `image`, `video`, and `audio`. The value must be the same as the `FileType` used when the watermark was embedded.
   * 
   * This parameter is required.
   * 
   * @example
   * video
   */
  fileType?: string;
  /**
   * @remarks
   * The URL of the file from which the watermark is to be extracted. Images, videos, and audio files are supported. Only the HTTP and HTTPS protocols are supported. The maximum file size is 150 MB. **The URL must be publicly accessible. Provide a presigned URL of an Alibaba Cloud OSS object in the same region as the called site (Hangzhou site -> regions in the Chinese mainland, Singapore site -> ap-southeast-1).**
   * 
   * @example
   * https://example.com/demo.mp4
   */
  fileUrl?: string;
  /**
   * @remarks
   * The reserved field. No valid values are available. Do not pass this field when you call the operation.
   * 
   * @example
   * ""
   * 
   * @deprecated
   */
  reserved?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      fileType: 'FileType',
      fileUrl: 'FileUrl',
      reserved: 'Reserved',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      fileType: 'string',
      fileUrl: 'string',
      reserved: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

