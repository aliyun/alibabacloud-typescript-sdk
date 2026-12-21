// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EmbedMultiChannelTextWatermarkResponseBody extends $dara.Model {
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
   * The watermarked content channel. The value is Base64-encoded UTF-8 text and must be decoded before publishing.
   * 
   * @example
   * 5paH5q2j...
   */
  content?: string;
  /**
   * @remarks
   * The number of committed bytes in the content channel.
   * 
   * @example
   * 1024
   */
  contentCommittedBytes?: number;
  /**
   * @remarks
   * Indicates whether the content channel was actually watermarked.
   * 
   * @example
   * true
   */
  contentWatermarked?: boolean;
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
   * The request-level description or error cause. For extraction operations, this provides the determination description when the request is successful.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The number of committed bytes in the reasoning channel.
   * 
   * @example
   * 4096
   */
  reasoningCommittedBytes?: number;
  /**
   * @remarks
   * The watermarked reasoning channel. The value is Base64-encoded UTF-8 text.
   * 
   * @example
   * 5oCn6YeP...
   */
  reasoningContent?: string;
  /**
   * @remarks
   * Indicates whether the reasoning channel was actually watermarked.
   * 
   * @example
   * true
   */
  reasoningWatermarked?: boolean;
  /**
   * @remarks
   * The **request ID**.
   * 
   * @example
   * A1B2C3D4-E5F6-7890-ABCD-EF1234567890
   */
  requestId?: string;
  /**
   * @remarks
   * **Indicates whether the request is successful**.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      content: 'Content',
      contentCommittedBytes: 'ContentCommittedBytes',
      contentWatermarked: 'ContentWatermarked',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      reasoningCommittedBytes: 'ReasoningCommittedBytes',
      reasoningContent: 'ReasoningContent',
      reasoningWatermarked: 'ReasoningWatermarked',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      content: 'string',
      contentCommittedBytes: 'number',
      contentWatermarked: 'boolean',
      httpStatusCode: 'string',
      message: 'string',
      reasoningCommittedBytes: 'number',
      reasoningContent: 'string',
      reasoningWatermarked: 'boolean',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

