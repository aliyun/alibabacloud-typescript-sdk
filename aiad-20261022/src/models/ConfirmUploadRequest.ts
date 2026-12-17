// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConfirmUploadRequest extends $dara.Model {
  /**
   * @remarks
   * The upload record ID, which can be used to confirm the upload or reference the file.
   * 
   * This parameter is required.
   * 
   * @example
   * upl_5811457b1f3949239c7183159b67a2ec
   */
  uploadRecordId?: string;
  static names(): { [key: string]: string } {
    return {
      uploadRecordId: 'UploadRecordId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      uploadRecordId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

