// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VerifyImageSignatureRequest extends $dara.Model {
  /**
   * @remarks
   * The URL of the image to verify. Specify either `ImageUrl` or `ObjectKey`. At least one of them is required.
   * 
   * @example
   * https://example.com/signed-photo.jpg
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

