// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeCompetitor extends $dara.Model {
  identifierList?: string[];
  /**
   * @example
   * 示例协同
   */
  name?: string;
  /**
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

