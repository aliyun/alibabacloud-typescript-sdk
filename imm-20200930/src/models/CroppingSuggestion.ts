// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Boundary } from "./Boundary";


export class CroppingSuggestion extends $dara.Model {
  /**
   * @remarks
   * The aspect ratio for image cropping.
   * 
   * @example
   * 2:3
   */
  aspectRatio?: string;
  /**
   * @remarks
   * The cropping boundary information.
   */
  boundary?: Boundary;
  /**
   * @remarks
   * The confidence level. Valid values: 0 to 1, where 0 indicates the lowest confidence and 1 indicates the highest confidence.
   * 
   * @example
   * 0.742
   */
  confidence?: number;
  static names(): { [key: string]: string } {
    return {
      aspectRatio: 'AspectRatio',
      boundary: 'Boundary',
      confidence: 'Confidence',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aspectRatio: 'string',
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

