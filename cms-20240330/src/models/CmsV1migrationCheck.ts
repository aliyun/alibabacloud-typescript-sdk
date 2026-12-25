// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CmsV1MigrationCheck extends $dara.Model {
  /**
   * @remarks
   * 检查结果码，NAME_ 表示名称问题，UNSUPPORTED_ 表示资源不支持。
   * 
   * @example
   * NAME_INVALID
   */
  code?: string;
  /**
   * @remarks
   * 检查结果说明。
   * 
   * @example
   * Target name must contain 1 to 256 characters
   */
  message?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      message: 'message',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

