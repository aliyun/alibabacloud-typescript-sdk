// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OneMetaKnowledgeBaseDocument extends $dara.Model {
  /**
   * @remarks
   * The document description.
   * 
   * @example
   * abc
   */
  description?: string;
  /**
   * @remarks
   * The number of knowledge chunks.
   * 
   * @example
   * 123
   */
  docsCount?: number;
  /**
   * @remarks
   * The document loader name.
   * 
   * @example
   * ADBPGLoader
   */
  documentLoaderName?: string;
  /**
   * @remarks
   * The document extension type.
   * 
   * @example
   * md
   */
  fileExt?: string;
  /**
   * @remarks
   * The document size in bytes.
   * 
   * @example
   * 20307
   */
  fileSize?: number;
  /**
   * @remarks
   * The document creation time.
   * 
   * @example
   * 2026-04-22 22:59:35
   */
  gmtCreate?: string;
  /**
   * @remarks
   * The document modification time.
   * 
   * @example
   * 2026-04-24 21:22:53
   */
  gmtModified?: string;
  /**
   * @remarks
   * The knowledge base ID.
   * 
   * @example
   * kb-***
   */
  kbUuid?: string;
  /**
   * @remarks
   * The document keywords.
   * 
   * @example
   * ["test","abc"]
   */
  keywords?: string;
  /**
   * @remarks
   * The document name.
   * 
   * @example
   * test.md
   */
  name?: string;
  /**
   * @remarks
   * The document status. Valid values:
   * 
   * - **0**: The document is parsed.
   * - **-1**: The document is not parsed.
   * - **-2**: The document is being parsed.
   * - **-3**: The document parsing failed.
   * - **-4**: The document parsing is canceled.
   * 
   * @example
   * 0
   */
  state?: number;
  /**
   * @remarks
   * The document summary.
   * 
   * @example
   * This is a test document.
   */
  summary?: string;
  /**
   * @remarks
   * The document tokenizer name.
   * 
   * @example
   * ChineseRecursiveTextSplitter
   */
  textSplitterName?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      docsCount: 'DocsCount',
      documentLoaderName: 'DocumentLoaderName',
      fileExt: 'FileExt',
      fileSize: 'FileSize',
      gmtCreate: 'GmtCreate',
      gmtModified: 'GmtModified',
      kbUuid: 'KbUuid',
      keywords: 'Keywords',
      name: 'Name',
      state: 'State',
      summary: 'Summary',
      textSplitterName: 'TextSplitterName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      docsCount: 'number',
      documentLoaderName: 'string',
      fileExt: 'string',
      fileSize: 'number',
      gmtCreate: 'string',
      gmtModified: 'string',
      kbUuid: 'string',
      keywords: 'string',
      name: 'string',
      state: 'number',
      summary: 'string',
      textSplitterName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

