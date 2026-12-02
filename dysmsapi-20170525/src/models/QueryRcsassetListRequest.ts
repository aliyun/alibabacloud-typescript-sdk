// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryRCSAssetListRequest extends $dara.Model {
  /**
   * @remarks
   * The asset code. This parameter is required and can be up to 64 characters in length. This code is returned when you create an asset by calling the [CreateRCSAsset](~~CreateRCSAsset~~) operation.
   * 
   * @example
   * ASSET_1721932656000a1b2c3
   */
  assetCode?: string;
  /**
   * @remarks
   * The expiration status filter. If this parameter is not specified, all assets are returned. Valid values:
   * 
   * - **0**: not expired.
   * - **1**: expired.
   * 
   * @example
   * 0
   */
  expireStatus?: number;
  /**
   * @remarks
   * The current page number, starting from 1. The value must be greater than 0.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNo?: number;
  /**
   * @remarks
   * The number of entries per page. Valid values: 1 to 50.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The signature name. This parameter is required and can be up to 128 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * Chinese_Signature
   */
  signName?: string;
  static names(): { [key: string]: string } {
    return {
      assetCode: 'AssetCode',
      expireStatus: 'ExpireStatus',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
      signName: 'SignName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetCode: 'string',
      expireStatus: 'number',
      pageNo: 'number',
      pageSize: 'number',
      signName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

