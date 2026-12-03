// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateReceiverRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the list.
   * 
   * @example
   * Description
   */
  desc?: string;
  ownerId?: number;
  /**
   * @remarks
   * The alias of the list. The alias must be an email address less than 30 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * a***@example.net
   */
  receiversAlias?: string;
  /**
   * @remarks
   * The name of the list. The name must be unique and 1 to 30 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  receiversName?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      desc: 'Desc',
      ownerId: 'OwnerId',
      receiversAlias: 'ReceiversAlias',
      receiversName: 'ReceiversName',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      desc: 'string',
      ownerId: 'number',
      receiversAlias: 'string',
      receiversName: 'string',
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

