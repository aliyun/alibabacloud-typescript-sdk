// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitTraceAbJobRequest extends $dara.Model {
  /**
   * @remarks
   * The URL for receiving callback notifications. Currently, only HTTP URLs are supported.
   * 
   * @example
   * http://example.com/callback
   */
  callBack?: string;
  /**
   * @remarks
   * The Base64-encoded encryption key.
   * 
   * @example
   * Qh6OdgIMcliQSI1fReOw****
   */
  cipherBase64ed?: string;
  /**
   * @remarks
   * The Object Storage Service (OSS) location of the input video. The region of the OSS bucket must be the same as the region where you use Media Processing Service (MPS).
   * 
   * >
   * 
   * @example
   * {"Bucket":"ivison-test","Location":"oss-cn-shanghai","Object":"test.mp4"}
   */
  input?: string;
  /**
   * @remarks
   * The watermark level. This parameter specifies the color channels for embedding the watermark. Valid values: 0 (U channel), 1 (UV channels), and 2 (YUV channels).
   * 
   * @example
   * 2
   */
  level?: number;
  /**
   * @remarks
   * The Object Storage Service (OSS) location for the job output. You must specify the output directory by using the `Dir` parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * {"Bucket":"ivison-test","Location":"oss-cn-shanghai","Dir":"out/"}
   */
  output?: string;
  /**
   * @remarks
   * The start time for embedding the watermark, in seconds.
   * 
   * @example
   * 0
   */
  startTime?: number;
  /**
   * @remarks
   * The total duration for embedding the watermark, in seconds.
   * 
   * @example
   * 360
   */
  totalTime?: number;
  /**
   * @remarks
   * A publicly accessible URL of the video. This URL overrides the `Input` parameter.
   * 
   * @example
   * http://www.example.com/video/test.mp4
   */
  url?: string;
  /**
   * @remarks
   * The custom user data. The maximum length is 1,024 bytes.
   * 
   * @example
   * 123
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      callBack: 'CallBack',
      cipherBase64ed: 'CipherBase64ed',
      input: 'Input',
      level: 'Level',
      output: 'Output',
      startTime: 'StartTime',
      totalTime: 'TotalTime',
      url: 'Url',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callBack: 'string',
      cipherBase64ed: 'string',
      input: 'string',
      level: 'number',
      output: 'string',
      startTime: 'number',
      totalTime: 'number',
      url: 'string',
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

