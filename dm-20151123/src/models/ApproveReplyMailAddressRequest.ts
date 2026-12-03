// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ApproveReplyMailAddressRequest extends $dara.Model {
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The ticket credential for the email address, which is a partial string included in the URL of the verification email.
   * 
   * This parameter is required.
   * 
   * @example
   * a724068dac9a45d19574375adeca0d7d
   */
  ticket?: string;
  static names(): { [key: string]: string } {
    return {
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      ticket: 'Ticket',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      ticket: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

