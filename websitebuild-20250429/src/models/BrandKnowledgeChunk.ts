// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeChunk extends $dara.Model {
  /**
   * @remarks
   * The knowledge base chunk ID.
   * 
   * @example
   * chunk_example001
   */
  chunkId?: string;
  /**
   * @remarks
   * The extracted or parsed content.
   * 
   * @example
   * Sample Technology provides enterprise software services
   */
  content?: string;
  /**
   * @remarks
   * The hierarchical title of the chunk in the original document.
   * 
   * @example
   * Products and services
   */
  hierarchicalTitle?: string;
  /**
   * @remarks
   * The page number of the chunk in the source document.
   * 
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

