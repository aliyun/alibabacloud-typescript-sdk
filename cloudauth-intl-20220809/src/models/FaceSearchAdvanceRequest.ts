// This file is auto-generated, don't edit it
import { Readable } from 'stream';
import * as $dara from '@darabonba/typescript';


export class FaceSearchAdvanceRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  faceGroupCodes?: string;
  /**
   * @example
   * Y
   */
  faceQualityCheck?: string;
  merchantUserId?: string;
  returnFaces?: string;
  sourceFacePicture?: string;
  sourceFacePictureFileObject?: Readable;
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

