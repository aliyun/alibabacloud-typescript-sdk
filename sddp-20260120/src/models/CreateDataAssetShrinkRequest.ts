// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDataAssetShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The list of data assets to be authorized. The list must contain at least one item. Each item must provide `InstanceId` and specify the asset type by using `ProductCode` or `ProductId`.
   */
  dataAssetListShrink?: string;
  /**
   * @remarks
   * The language code used in the request. Example for Simplified Chinese: `zh_cn`.
   * 
   * @example
   * zh_cn
   */
  lang?: string;
  static names(): { [key: string]: string } {
    return {
      dataAssetListShrink: 'DataAssetList',
      lang: 'Lang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataAssetListShrink: 'string',
      lang: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

