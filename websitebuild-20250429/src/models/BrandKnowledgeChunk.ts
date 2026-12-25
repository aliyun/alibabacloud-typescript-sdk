// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeChunk extends $dara.Model {
  /**
   * @example
   * chunk_example001
   */
  chunkId?: string;
  /**
   * @example
   * 示例科技提供企业软件服务。
   */
  content?: string;
  /**
   * @example
   * 产品与服务
   */
  hierarchicalTitle?: string;
  /**
   * @example
   * 2
   */
  pageNumber?: number;
  static names(): { [key: string]: string } {
    return {
      chunkId: 'ChunkId',
      content: 'Content',
      hierarchicalTitle: 'HierarchicalTitle',
      pageNumber: 'PageNumber',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chunkId: 'string',
      content: 'string',
      hierarchicalTitle: 'string',
      pageNumber: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

