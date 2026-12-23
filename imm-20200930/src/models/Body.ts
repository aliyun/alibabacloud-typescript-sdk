// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Boundary } from "./Boundary";


export class Body extends $dara.Model {
  /**
   * @remarks
   * The human body boundary object.
   */
  boundary?: Boundary;
  /**
   * @remarks
   * The confidence level of the human body. A higher confidence level indicates greater reliability. A value greater than 0.8 is considered reliable.
   * 
   * @example
   * 0.82
   */
  confidence?: number;
  static names(): { [key: string]: string } {
    return {
      boundary: 'Boundary',
      confidence: 'Confidence',
    };
  }

  static types(): { [key: string]: any } {
    return {
      boundary: Boundary,
      confidence: 'number',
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

