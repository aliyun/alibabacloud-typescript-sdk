// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMediaResourceIdRequest extends $dara.Model {
  /**
   * @remarks
   * The extended field.
   * 
   * > Required when the resource type is **image**.
   * 
   * @example
   * {\"img_rate\":\"oneToOne\"}
   */
  extendInfo?: string;
  /**
   * @remarks
   * The file size. Unit: bytes.
   * 
   * This parameter is required.
   * 
   * @example
   * 12
   */
  fileSize?: number;
  /**
   * @remarks
   * The description of the uploaded resource.
   * 
   * @example
   * Image information.
   */
  memo?: string;
  /**
   * @remarks
   * The resource address to retrieve.
   * 
   * This parameter is required.
   * 
   * @example
   * oss://alicom-fc-media/1947741454322274/alicom-fc-media/pic/202205191526575398603697152.png
   */
  ossKey?: string;
  /**
   * @remarks
   * The resource type.
   * 
   * - **1**: text.
   * - **2**: image. Small images are limited to 100 KB, and large images are limited to 2 MB. Images must be clear. Supported image formats: JPG, JPEG, and PNG.
   * - **3**: audio.
   * - **4**: video. Supported video format: MP4.
   * > 
   * > - When the resource type is image, **img_rate** is required.
   * > - 1:1 ratio: oneToOne
   * > - 16:9 ratio: sixteenToNine
   * > - 3:1 ratio: threeToOne
   * > - 48:65 ratio: fortyEightToSixtyFiv
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  resourceType?: number;
  static names(): { [key: string]: string } {
    return {
      extendInfo: 'ExtendInfo',
      fileSize: 'FileSize',
      memo: 'Memo',
      ossKey: 'OssKey',
      resourceType: 'ResourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extendInfo: 'string',
      fileSize: 'number',
      memo: 'string',
      ossKey: 'string',
      resourceType: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

