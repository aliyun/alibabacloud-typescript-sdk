// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckCodeRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  aliuid?: number;
  /**
   * @remarks
   * This parameter is required.
   */
  code?: string;
  static names(): { [key: string]: string } {
    return {
      aliuid: 'aliuid',
      code: 'code',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliuid: 'number',
      code: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

