// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateOutboundInternetAddressRequest extends $dara.Model {
  /**
   * @remarks
   * The JSON request body. The oldAddressList parameter specifies the list of addresses before the update, which can be obtained by calling ListOutboundInternetAddress. The newAddressList parameter specifies the list of addresses after the update. Addresses can include ports.
   * 
   * @example
   * {"oldAddressList":[],"newAddressList":["data.example.com:443"]}
   */
  body?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

