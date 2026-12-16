// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CompleteProtectedOriginalUploadShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The original document information. You must use the same asset ID, file size, and checksum as those used when uploading the chunks.
   * 
   * This parameter is required.
   */
  bodyShrink?: string;
  static names(): { [key: string]: string } {
    return {
      bodyShrink: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bodyShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

