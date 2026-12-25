// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BuySecretNoRequest extends $dara.Model {
  /**
   * @remarks
   * The location of the phone number.
   * 
   * > - Currently, only locations in the Chinese mainland are supported.
   * > - 95 numbers are not region-specific. If you purchase a 95 number, set this parameter to **Nationwide**.
   * 
   * This parameter is required.
   * 
   * @example
   * Hangzhou
   */
  city?: string;
  /**
   * @remarks
   * Specifies whether to place the phone number in the display number pool.
   * 
   * > This parameter takes effect only for customers who have enabled the number display feature.
   * 
   * @example
   * true
   */
  displayPool?: boolean;
  ownerId?: number;
  /**
   * @remarks
   * The key of the number pool. Logon to the [Phone Number Privacy Protection console](https://dypls.console.aliyun.com/dypls.htm#/account) and view the number pool key in the **Number Pool Management** section.
   * 
   * This parameter is required.
   * 
   * @example
   * FC123456
   */
  poolKey?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The prefix of the phone number. When you purchase a phone number, if you specify **SecretNo**, the system performs a fuzzy match on phone numbers based on the specified prefix.
   * 
   * > You can specify a prefix of up to 18 digits.
   * 
   * @example
   * 130
   */
  secretNo?: string;
  /**
   * @remarks
   * The type of the phone number. Valid values:
   * - **1**: virtual operator number, such as 170 or 171.
   * - **2**: carrier number.
   * - **3**: 95 number.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  specId?: number;
  static names(): { [key: string]: string } {
    return {
      city: 'City',
      displayPool: 'DisplayPool',
      ownerId: 'OwnerId',
      poolKey: 'PoolKey',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      secretNo: 'SecretNo',
      specId: 'SpecId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      city: 'string',
      displayPool: 'boolean',
      ownerId: 'number',
      poolKey: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      secretNo: 'string',
      specId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

