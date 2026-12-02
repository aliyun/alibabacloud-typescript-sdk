// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyIdpStatusRequest extends $dara.Model {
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
   * The ID of the identity source.
   * 
   * @example
   * idp-hlyexfvwert9m8****
   */
  idpId?: string;
  /**
   * @remarks
   * The new status of the identity source.
   * 
   * @example
   * 1
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      businessChannel: 'BusinessChannel',
      idpId: 'IdpId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessChannel: 'string',
      idpId: 'string',
      status: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

