// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPhoneEncryptionPublicKeyRequest extends $dara.Model {
  /**
   * @remarks
   * The space ID of the ISV sub-customer or the instance ID of the direct customer. You can view the space ID on the <props="china">[Channel management](https://chatapp.console.aliyun.com/ChannelsManagement)<props="intl">[Channel management](https://chatapp.console.alibabacloud.com/CustomerList) page.
   * 
   * @example
   * cams-kei****
   */
  custSpaceId?: string;
  ownerId?: number;
  /**
   * @remarks
   * The phone number. You can view the phone number on the **Phone number management** page by navigating to <props="china">[**Channel management**](https://chatapp.console.aliyun.com/ChannelsManagement)<props="intl">[Channel management](https://chatapp.console.alibabacloud.com/CustomerList) > **Management** > **WABA management** > **Phone number management**.
   * 
   * This parameter is required.
   * 
   * @example
   * 86189********
   */
  phoneNumber?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      custSpaceId: 'CustSpaceId',
      ownerId: 'OwnerId',
      phoneNumber: 'PhoneNumber',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      custSpaceId: 'string',
      ownerId: 'number',
      phoneNumber: 'string',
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

