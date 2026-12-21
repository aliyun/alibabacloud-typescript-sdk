// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EmbedTextWatermarkRequest extends $dara.Model {
  /**
   * @remarks
   * The Base64-encoded UTF-8 text. The maximum size is 64 KiB based on the decoded raw UTF-8 bytes.
   * 
   * This parameter is required.
   * 
   * @example
   * 5paH5q2j...
   */
  content?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

