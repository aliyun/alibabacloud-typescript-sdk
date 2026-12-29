// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PointInt64 extends $dara.Model {
  /**
   * @remarks
   * The distance of the vertex X-coordinate from the left edge, in pixels (px).
   * 
   * @example
   * 10
   */
  x?: number;
  /**
   * @remarks
   * The distance of the vertex Y-coordinate from the top edge, in pixels (px).
   * 
   * @example
   * 10
   */
  y?: number;
  static names(): { [key: string]: string } {
    return {
      x: 'X',
      y: 'Y',
    };
  }

  static types(): { [key: string]: any } {
    return {
      x: 'number',
      y: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

