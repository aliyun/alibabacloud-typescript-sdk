// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPromotionClickDetailRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  channel?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  needToDecrypt?: string;
  static names(): { [key: string]: string } {
    return {
      channel: 'channel',
      needToDecrypt: 'needToDecrypt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channel: 'string',
      needToDecrypt: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

