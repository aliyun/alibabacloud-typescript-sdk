// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpListFileCategoriesResponseBodyFileCategoryList extends $dara.Model {
  /**
   * @example
   * 3
   */
  code?: number;
  /**
   * @example
   * 文档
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
  fileCategoryList?: SddpListFileCategoriesResponseBodyFileCategoryList[];
  /**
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

