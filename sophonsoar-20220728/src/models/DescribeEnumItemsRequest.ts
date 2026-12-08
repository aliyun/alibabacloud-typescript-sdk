// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeEnumItemsRequest extends $dara.Model {
  /**
   * @remarks
   * The type of the enumeration value. Valid values:
   * - **process**: the enumeration for handling scenarios.
   * 
   * This parameter is required.
   * 
   * @example
   * process
   */
  enumType?: string;
  /**
   * @remarks
   * The language of the request and response messages. Valid values:
   * - **zh_cn**: Simplified Chinese. This is the default value.
   * - **en_us**: English (US).
   * 
   * @example
   * zh
   */
  lang?: string;
  static names(): { [key: string]: string } {
    return {
      enumType: 'EnumType',
      lang: 'Lang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enumType: 'string',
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

