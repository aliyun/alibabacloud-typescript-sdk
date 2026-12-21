// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EmbedTextWatermarkResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business error code. "OK" is returned if the request is successful.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The number of input bytes confirmed as committed by the algorithm.
   * 
   * @example
   * 2048
   */
  committedBytes?: number;
  /**
   * @remarks
   * The text with the embedded watermark, encoded in Base64 UTF-8. This can be directly passed as the Text parameter to ExtractTextWatermark. You must decode it before publishing.
   * 
   * @example
   * 5paH5q2j...
   */
  content?: string;
  /**
   * @remarks
   * The HTTP status code. A value of 200 is returned if the request is successful.
   * 
   * @example
   * 200
   */
  httpStatusCode?: string;
  /**
   * @remarks
   * The request-level description or error cause. For extraction operations, this provides the determination description upon success.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A1B2C3D4-E5F6-7890-ABCD-EF1234567890
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * Indicates whether the watermark was actually embedded. A value of false indicates that the text was returned as-is because it was too short to provide sufficient embedding positions. This is not a failure.
   * 
   * @example
   * true
   */
  watermarked?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      committedBytes: 'CommittedBytes',
      content: 'Content',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
      watermarked: 'Watermarked',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      committedBytes: 'number',
      content: 'string',
      httpStatusCode: 'string',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
      watermarked: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

