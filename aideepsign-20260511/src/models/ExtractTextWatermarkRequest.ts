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
   * The Base64-encoded UTF-8 text to be detected. The maximum size is 260 KiB based on the decoded raw UTF-8 byte count.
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
      text: 'Text',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fromStart: 'boolean',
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

