// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SavedQueryResource extends $dara.Model {
  /**
   * @remarks
   * 资源提供方，固定为 DLF。
   * 
   * This parameter is required.
   */
  provider?: string;
  /**
   * @remarks
   * 可扩展的 Fusion tier 标识，例如 standard、preview。非空且不能全为空白，最多 32 个 Unicode 字符；保存时不校验规格是否已启用。
   * 
   * This parameter is required.
   * 
   * @example
   * standard
   */
  spec?: string;
  static names(): { [key: string]: string } {
    return {
      provider: 'provider',
      spec: 'spec',
    };
  }

  static types(): { [key: string]: any } {
    return {
      provider: 'string',
      spec: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

