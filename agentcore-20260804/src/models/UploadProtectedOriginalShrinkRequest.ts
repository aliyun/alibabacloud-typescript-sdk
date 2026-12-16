// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UploadProtectedOriginalShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The content is transmitted in Base64 encoding. The decoded original file size ranges from 1 byte to 8 MiB.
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

