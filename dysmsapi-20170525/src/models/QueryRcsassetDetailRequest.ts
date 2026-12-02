// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryRCSAssetDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The asset code. This parameter is required and can be up to 64 characters in length. This code is returned when you create an asset by calling the CreateRCSAsset operation.
   * 
   * This parameter is required.
   * 
   * @example
   * ASSET_1721932656000a1b2c3
   */
  assetCode?: string;
  /**
   * @remarks
   * The signature name. This parameter is required and can be up to 128 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * Chinese name example
   */
  signName?: string;
  static names(): { [key: string]: string } {
    return {
      assetCode: 'AssetCode',
      signName: 'SignName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetCode: 'string',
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

