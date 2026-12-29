// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class WebofficeWatermark extends $dara.Model {
  /**
   * @remarks
   * The color and opacity of the text watermark.
   * 
   * @example
   * rgba(192, 192, 192, 0.6)
   */
  fillStyle?: string;
  /**
   * @remarks
   * The font information of the text watermark.
   * 
   * @example
   * bold 20px Serif
   */
  font?: string;
  /**
   * @remarks
   * The horizontal spacing of the text watermark, in pixels (px).
   * 
   * @example
   * 50
   */
  horizontal?: number;
  /**
   * @remarks
   * The rotation angle of the text watermark, in radians.
   * 
   * @example
   * -0.7853982
   */
  rotate?: number;
  /**
   * @remarks
   * The watermark type. Valid values:
   * 
   * - 0: no watermark
   * 
   * - 1: text watermark
   * 
   * @example
   * 1
   */
  type?: number;
  /**
   * @remarks
   * The text of the text watermark.
   * > You can specify this parameter only when Type is set to 1.
   * 
   * @example
   * example
   */
  value?: string;
  /**
   * @remarks
   * The vertical spacing of the text watermark, in pixels (px).
   * 
   * @example
   * 100
   */
  vertical?: number;
  static names(): { [key: string]: string } {
    return {
      fillStyle: 'FillStyle',
      font: 'Font',
      horizontal: 'Horizontal',
      rotate: 'Rotate',
      type: 'Type',
      value: 'Value',
      vertical: 'Vertical',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fillStyle: 'string',
      font: 'string',
      horizontal: 'number',
      rotate: 'number',
      type: 'number',
      value: 'string',
      vertical: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

