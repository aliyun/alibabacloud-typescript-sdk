// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { BrandKnowledgeChunk } from "./BrandKnowledgeChunk";


export class BrandKnowledgeChunkPage extends $dara.Model {
  /**
   * @example
   * 1
   */
  currentPageNum?: number;
  data?: BrandKnowledgeChunk[];
  /**
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @example
   * 28
   */
  totalItemNum?: number;
  /**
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

