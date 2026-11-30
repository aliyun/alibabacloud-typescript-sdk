// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class WatermarkSpec extends $dara.Model {
  /**
   * @remarks
   * The column for the event time property.
   * 
   * @example
   * time
   */
  column?: string;
  /**
   * @remarks
   * The watermark expression.
   * 
   * @example
   * INTERVAL \"5\" SECOND
   */
  watermarkExpression?: string;
  /**
   * @remarks
   * The watermark type.
   * 
   * @example
   * PERIODIC
   */
  watermarkType?: string;
  static names(): { [key: string]: string } {
    return {
      column: 'column',
      watermarkExpression: 'watermarkExpression',
      watermarkType: 'watermarkType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      column: 'string',
      watermarkExpression: 'string',
      watermarkType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

