// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetUploadBlindWatermarkLinkRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the blind watermark file to be uploaded.
   * 
   * This parameter is required.
   * 
   * @example
   * watermark-demo.png
   */
  fileName?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      fileName: 'FileName',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileName: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

