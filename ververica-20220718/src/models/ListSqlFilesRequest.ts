// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSqlFilesRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the query script for fuzzy matching.
   * 
   * @example
   * order-analysis
   */
  fuzzySqlFileName?: string;
  /**
   * @remarks
   * The ID of the parent folder.
   * 
   * @example
   * f47ac10b-58cc-xxxx-xxxx-xxxxxxxxxxxx
   */
  parentId?: string;
  static names(): { [key: string]: string } {
    return {
      fuzzySqlFileName: 'fuzzySqlFileName',
      parentId: 'parentId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fuzzySqlFileName: 'string',
      parentId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

