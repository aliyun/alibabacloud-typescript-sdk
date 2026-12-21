// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExtractTextWatermarkRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to start scanning from the beginning of the text.
   * 
   * @example
   * true
   */
  fromStart?: boolean;
  /**
   * @remarks
   * The optional custom key. The key must be 4 to 128 characters in length and can contain letters, digits, and hyphens (-). Underscores are not allowed. If this parameter is not specified, the server automatically assigns a key based on the tenant. The same key must be used for embedding and extraction to detect the watermark.
   * 
   * @example
   * my-team-key-01
   */
  subkey?: string;
  /**
   * @remarks
   * The Base64-encoded UTF-8 text to check. The maximum size is 260 KiB based on the decoded raw UTF-8 byte count.
   * 
   * This parameter is required.
   * 
   * @example
   * 5paH5q2j...
   */
  text?: string;
  static names(): { [key: string]: string } {
    return {
      fromStart: 'FromStart',
      subkey: 'Subkey',
      text: 'Text',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fromStart: 'boolean',
      subkey: 'string',
      text: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

