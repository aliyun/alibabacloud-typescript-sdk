// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgePageLink extends $dara.Model {
  /**
   * @remarks
   * The web page or content title.
   * 
   * @example
   * About Sample Technology
   */
  title?: string;
  /**
   * @remarks
   * The original web address.
   * 
   * @example
   * https://example.com/about
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      title: 'Title',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      title: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

