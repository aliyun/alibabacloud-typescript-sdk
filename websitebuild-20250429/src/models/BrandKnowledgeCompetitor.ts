// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeCompetitor extends $dara.Model {
  /**
   * @remarks
   * The competitor aliases.
   */
  identifierList?: string[];
  /**
   * @remarks
   * The competitor name.
   * 
   * @example
   * Sample collaboration
   */
  name?: string;
  /**
   * @remarks
   * The competitor official website.
   * 
   * @example
   * https://example.com
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      identifierList: 'IdentifierList',
      name: 'Name',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      identifierList: { 'type': 'array', 'itemType': 'string' },
      name: 'string',
      url: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.identifierList)) {
      $dara.Model.validateArray(this.identifierList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

