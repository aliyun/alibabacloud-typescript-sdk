// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ResourceTag extends $dara.Model {
  /**
   * @remarks
   * 标签键,最长 128 个字符
   * 
   * @example
   * team
   */
  key?: string;
  /**
   * @remarks
   * 标签值,最长 256 个字符
   * 
   * @example
   * recommendation
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'key',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

