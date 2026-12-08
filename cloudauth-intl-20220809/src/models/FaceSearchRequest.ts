// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FaceSearchRequest extends $dara.Model {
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
  sourceFacePictureFile?: string;
  sourceFacePictureUrl?: string;
  static names(): { [key: string]: string } {
    return {
      faceGroupCodes: 'FaceGroupCodes',
      faceQualityCheck: 'FaceQualityCheck',
      merchantUserId: 'MerchantUserId',
      returnFaces: 'ReturnFaces',
      sourceFacePicture: 'SourceFacePicture',
      sourceFacePictureFile: 'SourceFacePictureFile',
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
      sourceFacePictureFile: 'string',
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

