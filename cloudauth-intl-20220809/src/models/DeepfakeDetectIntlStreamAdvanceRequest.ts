// This file is auto-generated, don't edit it
import { Readable } from 'stream';
import * as $dara from '@darabonba/typescript';


export class DeepfakeDetectIntlStreamAdvanceRequest extends $dara.Model {
  /**
   * @remarks
   * The Base64-encoded string of the face image. For videos, pass the data as a stream.
   * 
   * @example
   * /9j/4AAQSkZJRgABAQAASxxxxxxx
   */
  faceBase64?: string;
  /**
   * @remarks
   * The file stream of the face image.
   * 
   * @example
   * InputStream
   */
  faceFileObject?: Readable;
  /**
   * @remarks
   * The input type of the face material. Valid values:
   * 
   * - IMAGE (default): face image.
   * - VIDEO: face video.
   * 
   * Note
   * Video processing takes a long time. Set the timeout period to a value greater than 3 seconds.
   * 
   * @example
   * IMAGE
   */
  faceInputType?: string;
  /**
   * @remarks
   * The URL of the face image.
   * 
   * @example
   * https://cn-shanghai-aliyun-cloudauth-xxxxxx.oss-cn-shanghai.aliyuncs.com/verify/xxxxx/xxxxx.jpeg
   */
  faceUrl?: string;
  /**
   * @remarks
   * The unique identifier of the merchant request. The value is a 32-character alphanumeric string.
   * 
   * The prefix consists of a custom merchant abbreviation, the middle part can contain a timestamp, and the suffix can be a random or incremental sequence.
   * 
   * @example
   * e0c34a***353888
   */
  merchantBizId?: string;
  /**
   * @remarks
   * The product solution to integrate. Valid value: FACE_DEEPFAKE.
   * 
   * @example
   * FACE_DEEPFAKE
   */
  productCode?: string;
  /**
   * @remarks
   * The custom authentication scene ID. You can use this ID to query related records in the console.
   * 
   * The value must be a 10-character string that consists of letters, digits, and underscores.
   * 
   * @example
   * 123****123
   */
  sceneCode?: string;
  static names(): { [key: string]: string } {
    return {
      faceBase64: 'FaceBase64',
      faceFileObject: 'FaceFile',
      faceInputType: 'FaceInputType',
      faceUrl: 'FaceUrl',
      merchantBizId: 'MerchantBizId',
      productCode: 'ProductCode',
      sceneCode: 'SceneCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      faceBase64: 'string',
      faceFileObject: 'Readable',
      faceInputType: 'string',
      faceUrl: 'string',
      merchantBizId: 'string',
      productCode: 'string',
      sceneCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

