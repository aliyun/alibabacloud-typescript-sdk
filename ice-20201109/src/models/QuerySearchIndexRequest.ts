// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QuerySearchIndexRequest extends $dara.Model {
  /**
   * @remarks
   * The index type. Valid values:
   * - mm: Large model.
   * - face: Face.
   * - aiLabel: Smart tag.
   * 
   * This parameter is required.
   * 
   * @example
   * mm
   */
  indexType?: string;
  /**
   * @remarks
   * The name of the search library.
   * - If you do not specify a search library name, the search index is created in the default search library of IMS by default. Default value: ims-default-search-lib.
   * - You can also call the [QuerySearchLib](https://help.aliyun.com/document_detail/2584455.html) operation to query existing search libraries.
   * 
   * @example
   * test1
   */
  searchLibName?: string;
  static names(): { [key: string]: string } {
    return {
      indexType: 'IndexType',
      searchLibName: 'SearchLibName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      indexType: 'string',
      searchLibName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

