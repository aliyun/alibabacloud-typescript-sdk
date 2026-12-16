// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAttackSurfaceStatisticsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The list of statistical scenarios.
   * 
   * This parameter is required.
   */
  scene?: string[];
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      scene: 'Scene',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      scene: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.scene)) {
      $dara.Model.validateArray(this.scene);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

