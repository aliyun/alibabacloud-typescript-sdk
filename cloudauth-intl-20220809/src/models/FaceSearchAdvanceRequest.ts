// This file is auto-generated, don't edit it
import { Readable } from 'stream';
import * as $dara from '@darabonba/typescript';


export class FaceSearchAdvanceRequest extends $dara.Model {
  /**
   * @remarks
   * The codes of the face databases created in the console. You can query up to 10 face databases at a time. Separate multiple face database codes with commas.
   * 
   * This parameter is required.
   * 
   * @example
   * shopk1ixr2
   */
  faceGroupCodes?: string;
  /**
   * @remarks
   * Specifies whether to enable the face quality check feature. By default, this feature is disabled. Valid values:
   * 
   * - N: disabled
   * - Y: enabled
   * 
   * @example
   * Y
   */
  faceQualityCheck?: string;
  /**
   * @remarks
   * The custom user identifier defined by the merchant, or other identifiers that can identify the user, such as a phone number or email address. Desensitize or hash this field in advance.
   * 
   * @example
   * 123456789
   */
  merchantUserId?: string;
  /**
   * @remarks
   * The number of faces to return when multiple faces exceed the matching threshold.
   * - Default value: 1.
   * - Maximum value: 5.
   * 
   * @example
   * 1
   */
  returnFaces?: string;
  /**
   * @remarks
   * The Base64-encoded string of the image. If you pass the face image as a Base64-encoded string, check the image size and do not upload oversized images.
   * 
   * @example
   * base64
   */
  sourceFacePicture?: string;
  /**
   * @remarks
   * The file stream of the face image.
   * 
   * @example
   * InputStream
   */
  sourceFacePictureFileObject?: Readable;
  /**
   * @remarks
   * The URL of the face image. The URL must be a publicly accessible HTTPS link.
   * 
   * @example
   * https://***face1.jpeg
   */
  sourceFacePictureUrl?: string;
  static names(): { [key: string]: string } {
    return {
      faceGroupCodes: 'FaceGroupCodes',
      faceQualityCheck: 'FaceQualityCheck',
      merchantUserId: 'MerchantUserId',
      returnFaces: 'ReturnFaces',
      sourceFacePicture: 'SourceFacePicture',
      sourceFacePictureFileObject: 'SourceFacePictureFile',
      sourceFacePictureUrl: 'SourceFacePictureUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      faceGroupCodes: 'string',
      faceQualityCheck: 'string',
      merchantUserId: 'string',
      returnFaces: 'string',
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

