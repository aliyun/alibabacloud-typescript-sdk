// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMobileRequest extends $dara.Model {
  /**
   * @remarks
   * The logon token obtained by the client SDK. The validity period and usage limits of the token are as follows:
   * - China Telecom: 10 minutes, can be used only once.
   * - China Unicom: 30 minutes, can be used only once.
   * - China Mobile: 2 minutes, can be used only once.
   * 
   * This parameter is required.
   * 
   * @example
   * Dfafdafad5422****
   */
  accessToken?: string;
  /**
   * @remarks
   * The external serial number.
   * 
   * @example
   * 22345****
   */
  outId?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      accessToken: 'AccessToken',
      outId: 'OutId',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessToken: 'string',
      outId: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

