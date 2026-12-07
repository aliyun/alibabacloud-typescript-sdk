// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSamlIdpMetadataRequest extends $dara.Model {
  /**
   * @remarks
   * The business channel.
   * 
   * @example
   * ENTERPRISE
   */
  businessChannel?: string;
  /**
   * @remarks
   * The ID of the SAML identity source whose metadata you want to delete.
   * 
   * @example
   * idp-hlyexfvwert9m8****
   */
  idpId?: string;
  static names(): { [key: string]: string } {
    return {
      businessChannel: 'BusinessChannel',
      idpId: 'IdpId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessChannel: 'string',
      idpId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

