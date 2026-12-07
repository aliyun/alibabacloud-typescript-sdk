// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyLoginMethodStatusRequest extends $dara.Model {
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
   * Specifies whether to enable the specified logon method.
   */
  enable?: boolean;
  /**
   * @remarks
   * The ID of the identity source corresponding to the logon method.
   * 
   * @example
   * idp-hlyexfvwert9m8****
   */
  idpId?: string;
  static names(): { [key: string]: string } {
    return {
      businessChannel: 'BusinessChannel',
      enable: 'Enable',
      idpId: 'IdpId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessChannel: 'string',
      enable: 'boolean',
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

