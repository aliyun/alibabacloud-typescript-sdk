// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddShortUrlRequest extends $dara.Model {
  /**
   * @remarks
   * The validity period of the short URL service. Unit: days. The maximum validity period is 90 days.
   * 
   * This parameter is required.
   * 
   * @example
   * 7
   */
  effectiveDays?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * Service name of the short URL service. Service name can be up to 13 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * Short URL test
   */
  shortUrlName?: string;
  /**
   * @remarks
   * The original URL. The URL can be up to 1,000 characters in length.
   * >Notice: Short Message Service (SMS) does not currently support this operation.
   * 
   * This parameter is required.
   * 
   * @example
   * https://www.****.com/product/sms
   */
  sourceUrl?: string;
  static names(): { [key: string]: string } {
    return {
      effectiveDays: 'EffectiveDays',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      shortUrlName: 'ShortUrlName',
      sourceUrl: 'SourceUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      effectiveDays: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      shortUrlName: 'string',
      sourceUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

