// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Boundary } from "./Boundary";


export class Codes extends $dara.Model {
  /**
   * @remarks
   * The boundary information of the code.
   */
  boundary?: Boundary;
  /**
   * @remarks
   * The confidence level of the code. A higher confidence level indicates higher reliability. A value greater than 0.8 is considered reliable.
   * 
   * @example
   * 0.9
   */
  confidence?: number;
  /**
   * @remarks
   * The code content.
   * 
   * @example
   * https://www.example.com
   */
  content?: string;
  /**
   * @remarks
   * The code type.
   * 
   * @example
   * qrcode
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      boundary: 'Boundary',
      confidence: 'Confidence',
      content: 'Content',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      boundary: Boundary,
      confidence: 'number',
      content: 'string',
      type: 'string',
    };
  }

  validate() {
    if(this.boundary && typeof (this.boundary as any).validate === 'function') {
      (this.boundary as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

