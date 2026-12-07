// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StopSyncRequest extends $dara.Model {
  /**
   * @remarks
   * The enterprise AD domain name.
   * 
   * @example
   * ad.example.com
   */
  adDomain?: string;
  /**
   * @remarks
   * The channel.
   * 
   * @example
   * ENTERPRISE
   */
  businessChannel?: string;
  /**
   * @remarks
   * The ID of the identity provider.
   * 
   * @example
   * idp-hlyexfvwert9m8****
   */
  idpId?: string;
  /**
   * @remarks
   * The ID of the office network.
   * 
   * @example
   * cn-hangzhou+dir-363353****
   */
  officeSiteId?: string;
  static names(): { [key: string]: string } {
    return {
      adDomain: 'AdDomain',
      businessChannel: 'BusinessChannel',
      idpId: 'IdpId',
      officeSiteId: 'OfficeSiteId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adDomain: 'string',
      businessChannel: 'string',
      idpId: 'string',
      officeSiteId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

