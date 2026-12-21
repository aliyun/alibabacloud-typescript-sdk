// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EmbedStreamingTextWatermarkResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business error code. A value of "OK" is returned if the request is successful.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * The cumulative watermarked body text, encoded in Base64. Use this text to completely replace the published text.
   * 
   * @example
   * ...
   */
  content?: string;
  /**
   * @remarks
   * The new body text cursor. Pass this value back exactly as received in the next frame.
   * 
   * @example
   * 1024
   */
  contentCommittedBytes?: number;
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
   * The request-level description or error cause.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * Indicates whether the reasoning channel is finalized. Pass this value back exactly as received in the next frame.
   * 
   * @example
   * true
   */
  reasoningClosed?: boolean;
  /**
   * @remarks
   * The new reasoning cursor. Pass this value back exactly as received in the next frame.
   * 
   * @example
   * 4096
   */
  reasoningCommittedBytes?: number;
  /**
   * @remarks
   * The cumulative watermarked reasoning text, encoded in Base64.
   * 
   * @example
   * ...
   */
  reasoningContent?: string;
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
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      content: 'Content',
      contentCommittedBytes: 'ContentCommittedBytes',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      reasoningClosed: 'ReasoningClosed',
      reasoningCommittedBytes: 'ReasoningCommittedBytes',
      reasoningContent: 'ReasoningContent',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      content: 'string',
      contentCommittedBytes: 'number',
      httpStatusCode: 'string',
      message: 'string',
      reasoningClosed: 'boolean',
      reasoningCommittedBytes: 'number',
      reasoningContent: 'string',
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

