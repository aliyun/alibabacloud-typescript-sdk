// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CancelPickUpWaybillRequest extends $dara.Model {
  /**
   * @remarks
   * The reason for cancellation.
   * 
   * This parameter is required.
   * 
   * @example
   * I no longer want to return the item
   */
  cancelDesc?: string;
  /**
   * @remarks
   * The external order ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1145678823****
   */
  outerOrderCode?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      cancelDesc: 'CancelDesc',
      outerOrderCode: 'OuterOrderCode',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cancelDesc: 'string',
      outerOrderCode: 'string',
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

