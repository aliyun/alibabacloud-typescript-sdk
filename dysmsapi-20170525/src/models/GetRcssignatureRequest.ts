// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetRCSSignatureRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the 5G message signature.
   * 
   * @example
   * Chinese name example
   */
  signName?: string;
  static names(): { [key: string]: string } {
    return {
      signName: 'SignName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      signName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

