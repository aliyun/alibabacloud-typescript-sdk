// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EmbedTextWatermarkRequest extends $dara.Model {
  /**
   * @remarks
   * The Base64-encoded UTF-8 text. The maximum size of the decoded raw UTF-8 bytes is 64 KiB.
   * 
   * This parameter is required.
   * 
   * @example
   * 5paH5q2j...
   */
  content?: string;
  /**
   * @remarks
   * The optional custom key, which must be 4 to 128 characters in length and can contain only letters, digits, and hyphens. Underscores are not allowed. If this parameter is not specified, the server automatically assigns a key based on the tenant. The same key must be used for embedding and extraction to ensure successful detection.
   * 
   * @example
   * my-team-key-01
   */
  subkey?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      subkey: 'Subkey',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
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

