// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeSource extends $dara.Model {
  /**
   * @remarks
   * The extracted or parsed content.
   * 
   * @example
   * Example Technology provides enterprise software services
   */
  content?: string;
  /**
   * @remarks
   * The content hash of the material body.
   * 
   * @example
   * e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
   */
  contentHash?: string;
  /**
   * @remarks
   * The knowledge base document ID.
   * 
   * @example
   * bkd_example001
   */
  documentId?: string;
  /**
   * @remarks
   * The source web address of the material.
   * 
   * @example
   * https://example.com/about
   */
  sourceUrl?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      contentHash: 'ContentHash',
      documentId: 'DocumentId',
      sourceUrl: 'SourceUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      contentHash: 'string',
      documentId: 'string',
      sourceUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

