// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EmbedMultiChannelTextWatermarkRequest extends $dara.Model {
  /**
   * @remarks
   * The **Base64-encoded content channel**. At least one of the three channels must be non-empty.
   * 
   * @example
   * 5paH5q2j...
   */
  content?: string;
  /**
   * @remarks
   * The **Base64-encoded prompt channel**.
   * 
   * @example
   * 6K+35L2c...
   */
  prompt?: string;
  /**
   * @remarks
   * The **Base64-encoded reasoning channel**.
   * 
   * @example
   * 5oCn6YeP...
   */
  reasoningContent?: string;
  /**
   * @remarks
   * The optional custom key, which must be 4 to 128 characters in length and can contain letters, digits, and hyphens (-). Underscores are not allowed. If this parameter is not specified, the server automatically assigns a key based on the tenant. The same key must be used for embedding and extraction to successfully detect the watermark.
   * 
   * @example
   * my-team-key-01
   */
  subkey?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      prompt: 'Prompt',
      reasoningContent: 'ReasoningContent',
      subkey: 'Subkey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      prompt: 'string',
      reasoningContent: 'string',
      subkey: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

