// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DetectAigcImageRequest extends $dara.Model {
  /**
   * @remarks
   * The URL of the image to be detected. Only the HTTP and HTTPS protocols are supported. Specify at least one of ImageUrl and ObjectKey.
   * 
   * @example
   * https://example.com/photo.jpg
   */
  imageUrl?: string;
  static names(): { [key: string]: string } {
    return {
      imageUrl: 'ImageUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imageUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

