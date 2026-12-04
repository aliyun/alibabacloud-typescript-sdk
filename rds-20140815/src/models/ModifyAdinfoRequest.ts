// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyADInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The username of the AD domain account.
   * 
   * @example
   * test_account
   */
  ADAccountName?: string;
  /**
   * @remarks
   * The Domain Name System (DNS) name of the AD domain.
   * 
   * @example
   * example.com
   */
  ADDNS?: string;
  /**
   * @remarks
   * The password of the AD domain account.
   * 
   * @example
   * test_password
   */
  ADPassword?: string;
  /**
   * @remarks
   * The IP address of the AD domain.
   * 
   * @example
   * 47.100.XX.XX
   */
  ADServerIpAddress?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request and prevent duplicate submissions. You can generate the token on the client side. The token must be unique across different requests. It can be up to 64 ASCII characters in length and cannot contain non-ASCII characters.
   * 
   * @example
   * ETnLKlblzczshOTUbOCz****
   */
  clientToken?: string;
  /**
   * @remarks
   * The instance ID. You can call the DescribeDBInstances operation to query the instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-uf6wjk5****
   */
  DBInstanceId?: string;
  ownerId?: number;
  /**
   * @remarks
   * The region ID. You can call the DescribeRegions operation to query the region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      ADAccountName: 'ADAccountName',
      ADDNS: 'ADDNS',
      ADPassword: 'ADPassword',
      ADServerIpAddress: 'ADServerIpAddress',
      clientToken: 'ClientToken',
      DBInstanceId: 'DBInstanceId',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ADAccountName: 'string',
      ADDNS: 'string',
      ADPassword: 'string',
      ADServerIpAddress: 'string',
      clientToken: 'string',
      DBInstanceId: 'string',
      ownerId: 'number',
      regionId: 'string',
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

