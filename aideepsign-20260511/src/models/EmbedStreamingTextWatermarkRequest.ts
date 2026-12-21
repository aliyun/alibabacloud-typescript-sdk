// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EmbedStreamingTextWatermarkRequest extends $dara.Model {
  /**
   * @remarks
   * The cumulative original body text up to the current point, encoded in Base64. At least one of this parameter and ReasoningContent must be non-empty. The total size of all decoded text must be less than or equal to 256 KiB.
   * 
   * @example
   * 5paH5q2j...
   */
  content?: string;
  /**
   * @remarks
   * The body text cursor from the previous frame response. Set this parameter to 0 for the first frame.
   * 
   * @example
   * 1024
   */
  contentCommittedBytes?: number;
  /**
   * @remarks
   * Specifies whether this is the final frame. Set this parameter to true for the final frame so that the algorithm finalizes and flushes all buffered content.
   * 
   * @example
   * false
   */
  isFinal?: boolean;
  /**
   * @remarks
   * The prompt, encoded in Base64. The size must be less than or equal to 64 KiB. The value must be identical to the first frame in every subsequent frame.
   * 
   * @example
   * 6K+35L2c...
   */
  prompt?: string;
  /**
   * @remarks
   * The reasoning finalization flag from the previous frame response. Pass this value back exactly as received in each frame. Set this parameter to false for the first frame.
   * 
   * @example
   * false
   */
  reasoningClosed?: boolean;
  /**
   * @remarks
   * The reasoning cursor from the previous frame response. Set this parameter to 0 for the first frame.
   * 
   * @example
   * 4096
   */
  reasoningCommittedBytes?: number;
  /**
   * @remarks
   * The cumulative original reasoning text up to the current point, encoded in Base64.
   * 
   * @example
   * 5oCn6YeP...
   */
  reasoningContent?: string;
  /**
   * @remarks
   * The optional custom subkey. The key must be 4 to 128 characters in length and can contain letters, digits, and hyphens (-). Underscores are not allowed. If you do not specify this parameter, the server automatically assigns a key based on the tenant. You must use the same key for embedding and extraction to successfully detect the watermark.
   * 
   * @example
   * my-team-key-01
   */
  subkey?: string;
  /**
   * @remarks
   * The cumulative watermarked body text from the previous frame response. Pass this value back exactly as received. Leave it empty for the first frame. The size must be less than or equal to 260 KiB.
   * 
   * @example
   * ...
   */
  watermarkedContent?: string;
  /**
   * @remarks
   * The cumulative watermarked reasoning text from the previous frame response. Pass this value back exactly as received. Leave it empty for the first frame.
   * 
   * @example
   * ...
   */
  watermarkedReasoningContent?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      contentCommittedBytes: 'ContentCommittedBytes',
      isFinal: 'IsFinal',
      prompt: 'Prompt',
      reasoningClosed: 'ReasoningClosed',
      reasoningCommittedBytes: 'ReasoningCommittedBytes',
      reasoningContent: 'ReasoningContent',
      subkey: 'Subkey',
      watermarkedContent: 'WatermarkedContent',
      watermarkedReasoningContent: 'WatermarkedReasoningContent',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      contentCommittedBytes: 'number',
      isFinal: 'boolean',
      prompt: 'string',
      reasoningClosed: 'boolean',
      reasoningCommittedBytes: 'number',
      reasoningContent: 'string',
      subkey: 'string',
      watermarkedContent: 'string',
      watermarkedReasoningContent: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

