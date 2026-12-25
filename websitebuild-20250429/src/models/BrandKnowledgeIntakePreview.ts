// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { BrandKnowledgePageLink } from "./BrandKnowledgePageLink";


export class BrandKnowledgeIntakePreview extends $dara.Model {
  /**
   * @example
   * 示例科技提供企业软件服务。
   */
  content?: string;
  /**
   * @example
   * 面向企业提供软件服务
   */
  description?: string;
  pages?: BrandKnowledgePageLink[];
  /**
   * @example
   * https://example.com/about
   */
  sourceUrl?: string;
  /**
   * @example
   * 关于示例科技
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      description: 'Description',
      pages: 'Pages',
      sourceUrl: 'SourceUrl',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      description: 'string',
      pages: { 'type': 'array', 'itemType': BrandKnowledgePageLink },
      sourceUrl: 'string',
      title: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.pages)) {
      $dara.Model.validateArray(this.pages);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

