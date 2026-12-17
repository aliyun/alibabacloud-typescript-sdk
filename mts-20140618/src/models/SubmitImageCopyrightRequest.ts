// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitImageCopyrightRequest extends $dara.Model {
  /**
   * @remarks
   * The watermark information.
   * 
   * This parameter is required.
   * 
   * @example
   * T-Head Semiconductor
   */
  message?: string;
  /**
   * @remarks
   * The OSS output path for the watermarked image.
   * 
   * > The region of the OSS bucket must be the same as the region of MPS.
   * 
   * @example
   * {"Bucket":"abc-test","Location":"oss-cn-shanghai","Object":"out.jpeg"}
   */
  output?: string;
  /**
   * @remarks
   * The watermark parameters. Metric description:
   * 
   * - width: the width of the output image.
   * - height: the height of the output image.
   * - afa: the transparent value of the watermark image. Valid values: 0 to 255.
   * - type: the watermark type. Valid values: 0 (Algorithm 0, applicable to game rendering) and 1 (Algorithm 1, applicable to general app rendering).
   * - version: the watermark version. Only 0 is supported.
   * 
   * @example
   * {"width":2999, "height":2999, "afa": 3, "type":1, "version":0}
   */
  params?: string;
  static names(): { [key: string]: string } {
    return {
      message: 'Message',
      output: 'Output',
      params: 'Params',
    };
  }

  static types(): { [key: string]: any } {
    return {
      message: 'string',
      output: 'string',
      params: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

