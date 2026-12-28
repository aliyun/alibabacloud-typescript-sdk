// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpListFileCategoriesResponseBodyFileCategoryList extends $dara.Model {
  /**
   * @remarks
   * The file category code. You can obtain it by calling SddpListFileCategories.
   * 
   * @example
   * 3
   */
  code?: number;
  /**
   * @remarks
   * The name of the file category.
   * 
   * @example
   * Document
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'number',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SddpListFileCategoriesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of file categories.
   */
  fileCategoryList?: SddpListFileCategoriesResponseBodyFileCategoryList[];
  /**
   * @remarks
   * The unique identifier of the request. You can use it to query call records.
   * 
   * @example
   * 7C1D2A98-8B6C-4213-9139-861EDF84EE39
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      fileCategoryList: 'FileCategoryList',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileCategoryList: { 'type': 'array', 'itemType': SddpListFileCategoriesResponseBodyFileCategoryList },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.fileCategoryList)) {
      $dara.Model.validateArray(this.fileCategoryList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

