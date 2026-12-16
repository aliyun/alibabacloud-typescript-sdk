// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAutoFixConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the automatic fix configuration.
   * 
   * @example
   * 12345
   */
  configId?: string;
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  static names(): { [key: string]: string } {
    return {
      configId: 'ConfigId',
      lang: 'Lang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configId: 'string',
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

