// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateTicketRequest extends $dara.Model {
  /**
   * @remarks
   * - The expiration time of the access token, in seconds. This specifies the period during which the user can access the page API. Default value: 86400 (one day). Valid values: 0 to 86400 (one day).
   * - The actual expiration time of the access token is the minimum value of accessTokenExpirationTime and expirationTime.
   * - If the API is called by using Security Token Service (STS), the actual expiration time of the access token is the minimum value of accessTokenExpirationTime, expirationTime, and the STS token expiration time.
   * 
   * @example
   * 600
   */
  accessTokenExpirationTime?: number;
  /**
   * @remarks
   * - The service endpoint can only be China (Shanghai) or Singapore, but the obtained ticket can be used in all regions.
   * - The expiration time of the embedded page URL, in seconds. Default value: 86400 (one day). Valid values: 0 to 2592000 (30 days).
   * 
   * @example
   * 86400
   */
  expirationTime?: number;
  static names(): { [key: string]: string } {
    return {
      accessTokenExpirationTime: 'accessTokenExpirationTime',
      expirationTime: 'expirationTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessTokenExpirationTime: 'number',
      expirationTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

