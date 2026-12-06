// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { BrandKnowledgePageLink } from "./BrandKnowledgePageLink";


export class BrandKnowledgeIntakePreview extends $dara.Model {
  /**
   * @remarks
   * The extracted or parsed body text.
   * 
   * @example
   * Example Technology provides enterprise software services
   */
  content?: string;
  /**
   * @remarks
   * The brand or collection target profile.
   * 
   * @example
   * Provides software services to enterprises
   */
  description?: string;
  /**
   * @remarks
   * The list of web pages discovered or processed.
   */
  pages?: BrandKnowledgePageLink[];
  /**
   * @remarks
   * The source web address of the data.
   * 
   * @example
   * https://example.com/about
   */
  sourceUrl?: string;
  /**
   * @remarks
   * The web page or content title.
   * 
   * @example
   * About Example Technology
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

