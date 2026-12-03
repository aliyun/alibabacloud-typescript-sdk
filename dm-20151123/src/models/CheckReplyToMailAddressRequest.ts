// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckReplyToMailAddressRequest extends $dara.Model {
  /**
   * @remarks
   * The language.
   * 
   * Valid values:
   * - en: English.
   * - Empty or other values: Chinese.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The ID of the sender address.
   * 
   * This parameter is required.
   * 
   * @example
   * 126545
   */
  mailAddressId?: number;
  ownerId?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * For more information about other regions, see [service registration endpoints](https://help.aliyun.com/document_detail/2862356.html).
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      mailAddressId: 'MailAddressId',
      ownerId: 'OwnerId',
      region: 'Region',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      mailAddressId: 'number',
      ownerId: 'number',
      region: 'string',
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

