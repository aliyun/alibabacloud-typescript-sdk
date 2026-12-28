// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MatchImageCacheRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the container image to be matched.
   * 
   * This parameter is required.
   */
  image?: string;
  /**
   * @remarks
   * The image platform used to match image caches. Default value: `linux/amd64`.
   * 
   * @example
   * windows/amd64
   */
  platform?: string;
  /**
   * @remarks
   * The region ID of the image caches to be matched.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      image: 'Image',
      platform: 'Platform',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      image: 'string',
      platform: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

