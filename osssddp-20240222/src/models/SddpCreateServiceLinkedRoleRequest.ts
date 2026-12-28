// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpCreateServiceLinkedRoleRequest extends $dara.Model {
  /**
   * @remarks
   * The language of the localizable text in the response. Common values include zh_cn for Simplified Chinese and en_us for English.
   * 
   * @example
   * zh_cn
   */
  lang?: string;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

