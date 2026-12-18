// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAccountsRequest extends $dara.Model {
  /**
   * @remarks
   * The account name.
   * 
   * @example
   * root
   */
  accountName?: string;
  /**
   * @remarks
   * The account type. For replica set instances, the value is normal. For sharded cluster instances, the value is cs or db.
   * 
   * @example
   * normal、cs、db
   */
  characterType?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * dds-bp1fd530f271****
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The filter condition for the database to which the account belongs. If this parameter is left empty, all accounts are returned. If this parameter is specified, only accounts in the specified database are returned.
   * 
   * > - Rule: If this parameter is not empty, it must be 1 to 63 characters in length. It cannot contain `/`, `\`, `.`, spaces, `"`, or `$`, and the value cannot be `local`. Otherwise, the `InvalidParameter` error is returned.
   * 
   * @example
   * admin
   */
  DBName?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      accountName: 'AccountName',
      characterType: 'CharacterType',
      DBInstanceId: 'DBInstanceId',
      DBName: 'DBName',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountName: 'string',
      characterType: 'string',
      DBInstanceId: 'string',
      DBName: 'string',
      ownerAccount: 'string',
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

