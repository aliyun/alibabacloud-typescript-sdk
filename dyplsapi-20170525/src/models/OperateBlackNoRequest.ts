// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperateBlackNoRequest extends $dara.Model {
  /**
   * @remarks
   * The blacklist number to manage.
   * > Only numbers of the **number pool blacklist** type are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * 150****0000
   */
  blackNo?: string;
  /**
   * @remarks
   * The type of operation to perform on the blacklist. Valid values:
   * 
   * - **AddBlack**: adds a number to the blacklist.
   * - **DeleteBlack**: deletes a number from the blacklist.
   * 
   * This parameter is required.
   * 
   * @example
   * AddBlack
   */
  operateType?: string;
  ownerId?: number;
  /**
   * @remarks
   * The key of the number pool.
   * 
   * You can obtain the **number pool key** on the [Number Pool Management](https://dyplsnext.console.aliyun.com/number-pool) page in the Number Privacy Protection console.
   * 
   * This parameter is required.
   * 
   * @example
   * FC123456****
   */
  poolKey?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The remarks.
   * 
   * @example
   * abcdef
   */
  tips?: string;
  static names(): { [key: string]: string } {
    return {
      blackNo: 'BlackNo',
      operateType: 'OperateType',
      ownerId: 'OwnerId',
      poolKey: 'PoolKey',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      tips: 'Tips',
    };
  }

  static types(): { [key: string]: any } {
    return {
      blackNo: 'string',
      operateType: 'string',
      ownerId: 'number',
      poolKey: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      tips: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

