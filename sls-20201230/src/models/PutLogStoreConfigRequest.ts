// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PutLogStoreConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The header keys used to extract the source IP address when writing to the Logstore. The order of the keys is sensitive, but the case is insensitive. After configuration, you must enable the appendMeta feature of the Logstore to record the source public IP address for the configuration to take effect. The IP address is extracted from the request headers based on the configured keys and added to the log tags.
   */
  clientIpHeaders?: string[];
  static names(): { [key: string]: string } {
    return {
      clientIpHeaders: 'clientIpHeaders',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientIpHeaders: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.clientIpHeaders)) {
      $dara.Model.validateArray(this.clientIpHeaders);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

