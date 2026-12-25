// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeMissing extends $dara.Model {
  /**
   * @example
   * 缺少标准版与专业版的主要功能差异。
   */
  missing?: string;
  /**
   * @example
   * 补充现有的服务版本对比表。
   */
  suggestMaterial?: string;
  static names(): { [key: string]: string } {
    return {
      missing: 'Missing',
      suggestMaterial: 'SuggestMaterial',
    };
  }

  static types(): { [key: string]: any } {
    return {
      missing: 'string',
      suggestMaterial: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

