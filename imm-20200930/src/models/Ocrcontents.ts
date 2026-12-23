// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Boundary } from "./Boundary";


export class OCRContents extends $dara.Model {
  /**
   * @remarks
   * The boundary.
   */
  boundary?: Boundary;
  /**
   * @remarks
   * The confidence level of the text. Valid values range from 0 (lowest confidence) to 1 (highest confidence).
   * 
   * @example
   * 0.8254936695098877
   */
  confidence?: number;
  /**
   * @remarks
   * The text content.
   * 
   * @example
   * Welcome to Intelligent Media Management
   */
  contents?: string;
  /**
   * @remarks
   * The language in BCP 47 format. This parameter is not supported in the current version.
   * 
   * @example
   * zh-hans
   */
  language?: string;
  static names(): { [key: string]: string } {
    return {
      boundary: 'Boundary',
      confidence: 'Confidence',
      contents: 'Contents',
      language: 'Language',
    };
  }

  static types(): { [key: string]: any } {
    return {
      boundary: Boundary,
      confidence: 'number',
      contents: 'string',
      language: 'string',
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

