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
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      prompt: 'Prompt',
      reasoningContent: 'ReasoningContent',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      prompt: 'string',
      reasoningContent: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

