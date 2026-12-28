// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MatchImageCacheResponseBody extends $dara.Model {
  /**
   * @remarks
   * The name of the container image in the matched image cache.
   */
  image?: string;
  /**
   * @remarks
   * The ID of the matched image cache.
   * 
   * @example
   * imc-bp1dj*****
   */
  imageCacheId?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 0E234675-3465-4CC3-9D0F-9A864BC*****
   */
  requestId?: string;
  /**
   * @remarks
   * The size of the matched image cache. Unit: GiB.
   * 
   * @example
   * 8
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      image: 'Image',
      imageCacheId: 'ImageCacheId',
      requestId: 'RequestId',
      size: 'Size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      image: 'string',
      imageCacheId: 'string',
      requestId: 'string',
      size: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

