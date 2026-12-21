// This file is auto-generated, don't edit it
import { Readable } from 'stream';
import * as $dara from '@darabonba/typescript';


export class FaceQualityCheckAdvanceRequest extends $dara.Model {
  /**
   * @remarks
   * The custom user ID or another identifier that can identify a specific user, such as a phone number or email address. Desensitize the value of this field in advance, such as by hashing the value.
   * 
   * @example
   * 123456789
   */
  merchantUserId?: string;
  /**
   * @remarks
   * The Base64-encoded string of the photo. If you use Base64 encoding to pass the face photo, check the photo size and do not upload excessively large photos.
   * 
   * @example
   * base64
   */
  sourceFacePicture?: string;
  /**
   * @remarks
   * The face image file transmitted as a file stream.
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

