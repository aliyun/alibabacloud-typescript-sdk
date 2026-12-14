// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DomainKnowledgeRetrieveRequest extends $dara.Model {
  /**
   * @remarks
   * The number of retrieve results that need to be returned.
   * 
   * @example
   * 5
   */
  globalTopN?: number;
  /**
   * @remarks
   * Keywords to be retrieved.
   * 
   * This parameter is required.
   * 
   * @example
   * how to renew
   */
  keyword?: string;
  /**
   * @remarks
   * Search knowledge base sites, including domestic cn, international intl, and all.
   * 
   * @example
   * all
   */
  site?: string;
  static names(): { [key: string]: string } {
    return {
      globalTopN: 'GlobalTopN',
      keyword: 'Keyword',
      site: 'Site',
    };
  }

  static types(): { [key: string]: any } {
    return {
      globalTopN: 'number',
      keyword: 'string',
      site: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

