// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddressVerifyProRequest extends $dara.Model {
  /**
   * @example
   * PHL
   */
  allowedCountry?: string;
  /**
   * @example
   * Tk9SSUQuMS*****************ZDNmNWY5NzQxOW1o
   */
  deviceToken?: string;
  /**
   * @example
   * ADD_VERIFY_PRO
   */
  productCode?: string;
  static names(): { [key: string]: string } {
    return {
      allowedCountry: 'AllowedCountry',
      deviceToken: 'DeviceToken',
      productCode: 'ProductCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowedCountry: 'string',
      deviceToken: 'string',
      productCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

