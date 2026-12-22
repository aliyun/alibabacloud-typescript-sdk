// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreatePdnsAppKeyRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the language of the response.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The remark provided when creating the AppKey.
   * 
   * @example
   * Test remark
   */
  remark?: string;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      remark: 'Remark',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      remark: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

