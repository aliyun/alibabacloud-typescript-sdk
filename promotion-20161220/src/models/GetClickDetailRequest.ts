// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetClickDetailRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  channel?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  needToDecrypt?: boolean;
  static names(): { [key: string]: string } {
    return {
      channel: 'channel',
      needToDecrypt: 'needToDecrypt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      channel: 'string',
      needToDecrypt: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

