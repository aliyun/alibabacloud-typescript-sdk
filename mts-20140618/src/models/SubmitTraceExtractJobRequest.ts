// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitTraceExtractJobRequest extends $dara.Model {
  /**
   * @remarks
   * The callback URL for job results. Only HTTP URLs are supported.
   * 
   * @example
   * http://example.com/callback
   */
  callBack?: string;
  /**
   * @remarks
   * The OSS address of the input file for trace watermark extraction.
   * 
   * @example
   * {"Bucket":"example","Location":"oss-cn-shanghai","Object":"example.mp4"}
   */
  input?: string;
  /**
   * @remarks
   * Parameters for the extraction job, specified as a JSON string. The following parameter is supported:
   * 
   * - m3u8Type: The algorithm type. Default: v1.
   * 
   *   - v1: Extracts an M3U8 file with an absolute path.
   * 
   *   - v2: Extracts an M3U8 file with a relative path.
   * 
   * @example
   * {"m3u8Type":"v1"}
   */
  params?: string;
  /**
   * @remarks
   * A publicly accessible URL of the video file. If specified, this URL is used as the job input and takes precedence over the Input parameter.
   * 
   * @example
   * http://www.example.com/video/test.mp4
   */
  url?: string;
  /**
   * @remarks
   * User-defined data. Maximum length: 1,024 bytes.
   * 
   * @example
   * 123
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      callBack: 'CallBack',
      input: 'Input',
      params: 'Params',
      url: 'Url',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      callBack: 'string',
      input: 'string',
      params: 'string',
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

