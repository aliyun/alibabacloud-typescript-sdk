// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfigSetRelationFromAddressRequest extends $dara.Model {
  /**
   * @remarks
   * The sender address. Required.
   * 
   * @example
   * test@example.com
   */
  fromAddress?: string;
  /**
   * @remarks
   * The ID of the sender configuration. Required.
   * 
   * @example
   * a3xxxfee-f95e-459c-a15e-fd5xxxxxx1ba
   */
  id?: string;
  static names(): { [key: string]: string } {
    return {
      fromAddress: 'FromAddress',
      id: 'Id',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fromAddress: 'string',
      id: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

