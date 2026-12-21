// This file is auto-generated, don't edit it
import { Readable } from 'stream';
import * as $dara from '@darabonba/typescript';


export class FaceAttributeCheckAdvanceRequest extends $dara.Model {
  /**
   * @remarks
   * The custom user ID or another identifier that can identify a specific user, such as a phone number or email address. Desensitize the value of this field in advance, for example, by hashing the value.
   * 
   * @example
   * 123456789
   */
  merchantUserId?: string;
  /**
   * @remarks
   * The Base64-encoded string of the image. If you pass the face image as a Base64-encoded string, check the image size and do not upload an excessively large image.
   * 
   * @example
   * base64
   */
  sourceFacePicture?: string;
  /**
   * @remarks
   * The face image transmitted as a file stream.
   * 
   * @example
   * InputStream
   */
  sourceFacePictureFileObject?: Readable;
  /**
   * @remarks
   * The URL of the face image. The URL must be a publicly accessible HTTP or HTTPS link.
   * 
   * @example
   * https://***face1.jpeg
   */
  sourceFacePictureUrl?: string;
  static names(): { [key: string]: string } {
    return {
      merchantUserId: 'MerchantUserId',
      sourceFacePicture: 'SourceFacePicture',
      sourceFacePictureFileObject: 'SourceFacePictureFile',
      sourceFacePictureUrl: 'SourceFacePictureUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      merchantUserId: 'string',
      sourceFacePicture: 'string',
      sourceFacePictureFileObject: 'Readable',
      sourceFacePictureUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

