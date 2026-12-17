// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchGetMediaInfosShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The array of media asset IDs to query. A maximum of 100 items are allowed, and duplicate items count towards the limit. If an empty array is passed, both result lists are empty.
   */
  mediaIdsShrink?: string;
  static names(): { [key: string]: string } {
    return {
      mediaIdsShrink: 'MediaIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mediaIdsShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

