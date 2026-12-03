// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ChatappBindWabaRequest extends $dara.Model {
  /**
   * @remarks
   * The currency type.
   * 
   * @example
   * Sample value
   */
  currency?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The WABA ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 33993***
   */
  wabaId?: string;
  static names(): { [key: string]: string } {
    return {
      currency: 'Currency',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      wabaId: 'WabaId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currency: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      wabaId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

