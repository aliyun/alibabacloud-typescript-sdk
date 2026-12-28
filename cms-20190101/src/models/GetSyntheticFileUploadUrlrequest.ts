// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSyntheticFileUploadURLRequest extends $dara.Model {
  /**
   * @remarks
   * The original name of the file to be uploaded, which can include an extension.
   * 
   * This parameter is required.
   * 
   * @example
   * root-ca.crt
   */
  fileName?: string;
  /**
   * @remarks
   * The type code of the file to be uploaded. The server recognizes `0` (`NOOP`), `1` (CA certificate), and `2` (user certificate).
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

