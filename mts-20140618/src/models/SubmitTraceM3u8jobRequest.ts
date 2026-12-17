// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitTraceM3u8JobRequest extends $dara.Model {
  /**
   * @remarks
   * The URI of the key server.
   * 
   * @example
   * https://cipher.abc.com
   */
  keyUri?: string;
  /**
   * @remarks
   * The media ID of the processed AB stream. You can obtain it from the response parameters of the operation for submitting a video tracing watermark AB stream.
   * 
   * @example
   * 437bd2b516ffda105d07b12a9a82****
   */
  mediaId?: string;
  /**
   * @remarks
   * The OSS output URL for the M3U8 file.
   * 
   * 
   * > The region of the OSS bucket must be the same as the region of the current MPS service.
   * 
   * @example
   * {"Bucket":"exampleBucket","Location":"oss-cn-shanghai","Object":"out.m3u8"}
   */
  output?: string;
  /**
   * @remarks
   * The watermark job parameters, in JSON string format. The following parameters are supported:
   * 
   * - m3u8Type: the algorithm type. Default value: v1.
   * 
   *   - v1: generates an M3U8 file with absolute paths, which can be played directly. The signature authentication is valid for 24 hours. After it expires, you must resubmit the job to obtain the M3U8 file.
   * 
   *   - v2: generates an M3U8 file with relative paths, which must be placed in the same path as the TS files.
   * 
   * @example
   * {"m3u8Type":"v1"}
   */
  params?: string;
  /**
   * @remarks
   * The tracing watermark information.
   * 
   * @example
   * Today Monday
   */
  trace?: string;
  static names(): { [key: string]: string } {
    return {
      keyUri: 'KeyUri',
      mediaId: 'MediaId',
      output: 'Output',
      params: 'Params',
      trace: 'Trace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyUri: 'string',
      mediaId: 'string',
      output: 'string',
      params: 'string',
      trace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

