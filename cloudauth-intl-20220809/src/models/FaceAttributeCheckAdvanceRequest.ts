// This file is auto-generated, don't edit it
import { Readable } from 'stream';
import * as $dara from '@darabonba/typescript';


export class FaceAttributeCheckAdvanceRequest extends $dara.Model {
  merchantUserId?: string;
  sourceFacePicture?: string;
  sourceFacePictureFileObject?: Readable;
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

