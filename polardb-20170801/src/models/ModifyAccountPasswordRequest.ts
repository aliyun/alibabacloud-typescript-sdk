// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyAccountPasswordRequest extends $dara.Model {
  /**
   * @remarks
   * The account name.
   * 
   * This parameter is required.
   * 
   * @example
   * testacc
   */
  accountName?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the token, but you must make sure that the token is unique among different requests. The token can be up to 64 ASCII characters in length and is case-sensitive.
   * 
   * @example
   * 123e4567-e89b-12d3-a456-426655440000
   */
  clientToken?: string;
  /**
   * @remarks
   * The cluster ID.
   * 
   * This parameter is required.
   * 
   * @example
   * pc-************
   */
  DBClusterId?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run. Valid values:
   * - true: performs a dry run. The system checks your identity and permissions, and verifies the request parameters and the target cluster. If the request passes the dry run, the DryRunOperation error code is returned, and no actual resource changes or tasks are performed. If the dry run fails, the corresponding error code is returned, such as InvalidAccountPassword.Malformed. For example, if DryRun is set to true and the checks pass, Code=DryRunOperation is returned. If the checks fail, Code=InvalidAccountPassword.Malformed is returned. A dry run does not cover all quota, dependency, or conflict checks in the actual execution phase. Passing a dry run does not guarantee that the subsequent formal execution will succeed.
   * - false: performs actual operations.
   * Default value: false.
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The new password of the account. The password must meet the following requirements:
   * * It must contain at least three of the following character types: uppercase letters, lowercase letters, digits, and special characters.
   * * It must be 8 to 32 characters in length.
   * * Special characters include `!@#$%^&*()_+-=`.
   * 
   * This parameter is required.
   * 
   * @example
   * Pw123456
   */
  newAccountPassword?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The password type.
   * 
   * @example
   * Tair
   */
  passwordType?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      accountName: 'AccountName',
      clientToken: 'ClientToken',
      DBClusterId: 'DBClusterId',
      dryRun: 'DryRun',
      newAccountPassword: 'NewAccountPassword',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      passwordType: 'PasswordType',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountName: 'string',
      clientToken: 'string',
      DBClusterId: 'string',
      dryRun: 'boolean',
      newAccountPassword: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      passwordType: 'string',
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

