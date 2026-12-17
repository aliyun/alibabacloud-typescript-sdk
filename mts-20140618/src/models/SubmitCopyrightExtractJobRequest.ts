// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitCopyrightExtractJobRequest extends $dara.Model {
  /**
   * @remarks
   * The callback URL for the node result. Only HTTP URLs are supported.
   * 
   * @example
   * http://example.com/callback
   */
  callBack?: string;
  /**
   * @remarks
   * The input Object Storage Service (OSS) URL of the file from which the copyright watermark is to be extracted.
   * 
   * @example
   * {"Bucket":"example","Location":"oss-cn-shanghai","Object":"example.mp4"}
   */
  input?: string;
  /**
   * @remarks
   * The watermark job parameters in JSON string format. The following parameters are supported:
   * 
   * - algoType: the algorithm type. Default value: v1.
   *   - v1: long video copyright extraction.
   *   - v2: short video copyright extraction.
   * 
   * @example
   * {"algoType":"v1"}
   */
  params?: string;
  /**
   * @remarks
   * The video URL that supports public network access. If you specify this parameter, it is preferentially used as the node input. Otherwise, the Input parameter is used.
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

