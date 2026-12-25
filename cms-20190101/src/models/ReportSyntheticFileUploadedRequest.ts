// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ReportSyntheticFileUploadedRequest extends $dara.Model {
  /**
   * @remarks
   * The `fileName` returned when you obtain the upload URL for the site monitoring file. Pass this value exactly as returned after the upload is complete. You must call this operation within 15 minutes after the file name is generated.
   * 
   * This parameter is required.
   * 
   * @example
   * ca-cert_41ab6cc3-f229-48ea-91b1-3e35a90fefb0_1797984000000
   */
  fileName?: string;
  /**
   * @remarks
   * The type code of the site monitoring file. Set this parameter to `1` when you report a CA certificate file.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  fileType?: number;
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      fileName: 'FileName',
      fileType: 'FileType',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileName: 'string',
      fileType: 'number',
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

