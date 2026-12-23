// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateChunksShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * A maximum of 100 items within the same asset.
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

