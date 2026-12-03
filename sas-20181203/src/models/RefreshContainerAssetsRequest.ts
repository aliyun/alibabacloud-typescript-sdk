// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RefreshContainerAssetsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the Asset Type of the container assets to refresh. Valid values:
   * - **IMAGE**: Container images.
   * - **CONTAINER**: Containers.
   * 
   * This parameter is required.
   * 
   * @example
   * IMAGE
   */
  assetType?: string;
  static names(): { [key: string]: string } {
    return {
      assetType: 'AssetType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

