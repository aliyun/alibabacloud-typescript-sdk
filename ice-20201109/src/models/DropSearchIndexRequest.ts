// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DropSearchIndexRequest extends $dara.Model {
  /**
   * @remarks
   * The type of the index. Valid values:
   * - mm: large model.
   * - face: face.
   * - aiLabel: smart tag.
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
   * 
   * - If you do not specify the search library name, the search index is created in the default search library of Intelligent Media Services (IMS) by default. Default value: ims-default-search-lib.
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

