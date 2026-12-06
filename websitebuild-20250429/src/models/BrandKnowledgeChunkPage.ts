// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { BrandKnowledgeChunk } from "./BrandKnowledgeChunk";


export class BrandKnowledgeChunkPage extends $dara.Model {
  /**
   * @remarks
   * The current page number, starting from 1.
   * 
   * @example
   * 1
   */
  currentPageNum?: number;
  /**
   * @remarks
   * The list of records on the current page.
   */
  data?: BrandKnowledgeChunk[];
  /**
   * @remarks
   * The maximum number of records returned per page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of matching records.
   * 
   * @example
   * 28
   */
  totalItemNum?: number;
  /**
   * @remarks
   * The total number of pages for matching records.
   * 
   * @example
   * 2
   */
  totalPageNum?: number;
  static names(): { [key: string]: string } {
    return {
      currentPageNum: 'CurrentPageNum',
      data: 'Data',
      pageSize: 'PageSize',
      totalItemNum: 'TotalItemNum',
      totalPageNum: 'TotalPageNum',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPageNum: 'number',
      data: { 'type': 'array', 'itemType': BrandKnowledgeChunk },
      pageSize: 'number',
      totalItemNum: 'number',
      totalPageNum: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

