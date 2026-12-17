// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateOssUploadRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure idempotence. Keep the same value for retries of the same logical request, and use a new value for a new request. The value can be up to 128 characters in length.
   * 
   * @example
   * 559042c9-b928-4aec-ba5f-44bbf6e81ba6
   */
  clientToken?: string;
  /**
   * @remarks
   * The file name extension, such as `.png` or `.mp4`.
   * 
   * This parameter is required.
   * 
   * @example
   * .png
   */
  fileExt?: string;
  /**
   * @remarks
   * The name of the file to be uploaded. The value can be up to 256 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * travel-cup.png
   */
  fileName?: string;
  /**
   * @remarks
   * The business purpose tag of the file. The value must be 1 to 64 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * ImageInput
   */
  fileType?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      fileExt: 'FileExt',
      fileName: 'FileName',
      fileType: 'FileType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      fileExt: 'string',
      fileName: 'string',
      fileType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

