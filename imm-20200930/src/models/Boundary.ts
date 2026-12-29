// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { PointInt64 } from "./PointInt64";


export class Boundary extends $dara.Model {
  /**
   * @remarks
   * The height in pixels (px).
   * 
   * @example
   * 300
   */
  height?: number;
  /**
   * @remarks
   * The distance of the vertex X-coordinate from the left edge, in pixels (px).
   * 
   * @example
   * 10
   */
  left?: number;
  /**
   * @remarks
   * The closed polygon area enclosed by multiple points. This is valid when the boundary describes a polygon box instead of a rectangular box. >Notice: This field and the rectangular area parameters composed of Width, Height, Left, and Top are mutually exclusive. The boundary description can only be a rectangular box or a polygon box, and the specific type matches the shape of the box content.
   */
  polygon?: PointInt64[];
  /**
   * @remarks
   * The distance of the vertex Y-coordinate from the top edge, in pixels (px).
   * 
   * @example
   * 30
   */
  top?: number;
  /**
   * @remarks
   * The width in pixels (px).
   * 
   * @example
   * 200
   */
  width?: number;
  static names(): { [key: string]: string } {
    return {
      height: 'Height',
      left: 'Left',
      polygon: 'Polygon',
      top: 'Top',
      width: 'Width',
    };
  }

  static types(): { [key: string]: any } {
    return {
      height: 'number',
      left: 'number',
      polygon: { 'type': 'array', 'itemType': PointInt64 },
      top: 'number',
      width: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.polygon)) {
      $dara.Model.validateArray(this.polygon);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

