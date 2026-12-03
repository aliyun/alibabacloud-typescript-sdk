// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveUserSuppressionRequest extends $dara.Model {
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The IDs of the invalid addresses.
   * 
   * Separate multiple values with commas (,).
   * 
   * You can call the ListUserSuppression operation to obtain the suppression ID.
   * 
   * @example
   * 59511
   */
  suppressionIds?: string;
  static names(): { [key: string]: string } {
    return {
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      suppressionIds: 'SuppressionIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      suppressionIds: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

