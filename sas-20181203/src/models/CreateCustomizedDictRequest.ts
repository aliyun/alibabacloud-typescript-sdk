// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCustomizedDictRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the language for requests and responses. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * Specifies whether to overwrite the existing dictionary. Valid values:
   * - true: Overwrites the existing dictionary.
   * - false: Does not overwrite the existing dictionary.
   * 
   * @example
   * false
   */
  override?: boolean;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 106.11.43.***
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      lang: 'Lang',
      override: 'Override',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      lang: 'string',
      override: 'boolean',
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

