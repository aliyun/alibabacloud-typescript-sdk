// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FindLatestUserCodeRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  aliuid?: number;
  /**
   * @remarks
   * This parameter is required.
   */
  definitionCode?: string;
  static names(): { [key: string]: string } {
    return {
      aliuid: 'aliuid',
      definitionCode: 'definitionCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliuid: 'number',
      definitionCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

