// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BatchGetMediaInfosShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * 媒资 ID 数组。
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

