// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIndexFileDetailsResponseBodyDataDocuments extends $dara.Model {
  /**
   * @remarks
   * The custom chunking mode.
   * 
   * @example
   * DashSplitter
   */
  chunkMode?: string;
  /**
   * @remarks
   * The chunk size, which is the number of characters in a text chunk.
   * 
   * @example
   * 600
   */
  chunkSize?: string;
  /**
   * @remarks
   * The error code for the file import.
   * 
   * @example
   * 110002
   */
  code?: string;
  /**
   * @remarks
   * The file format. Valid values: pdf, docx, doc, txt, md, pptx, ppt, png, jpg, jpeg, bmp, gif, and EXCEL.
   * 
   * @example
   * pdf
   */
  documentType?: string;
  /**
   * @remarks
   * Specifies whether header assembly is supported for Excel files.
   * 
   * @example
   * true
   */
  enableHeaders?: string;
  /**
   * @remarks
   * The time when the file was imported to the knowledge base. The value is a UNIX timestamp.
   * 
   * @example
   * 1744856423000
   */
  gmtModified?: number;
  /**
   * @remarks
   * The file ID.
   * 
   * @example
   * doc_c134aa2073204a5d936d870bf960f56axxxxxxxx
   */
  id?: string;
  /**
   * @remarks
   * The file import error message.
   * 
   * @example
   * check fileUrlKey[file_path] / fileNameKey[null] / fileExtensionKey[file_extension] is invalid
   */
  message?: string;
  /**
   * @remarks
   * The metadata extracted from the document.
   * 
   * @example
   * {
   *   "doc_summary": ["Example 1."],
   *   "health_rule": ["Example 2"]
   * }
   */
  metaExtractInfo?: string;
  /**
   * @remarks
   * The file name.
   * 
   * @example
   * Translation platform O&M document
   */
  name?: string;
  /**
   * @remarks
   * The chunk overlap size.
   * 
   * @example
   * 100
   */
  overlapSize?: string;
  /**
   * @remarks
   * The file size, in bytes.
   * 
   * @example
   * 996764
   */
  size?: number;
  /**
   * @remarks
   * The category ID.
   * 
   * @example
   * cate_21a407a3372c4ba7aedc649709143f0cxxxxxxxx
   */
  sourceId?: string;
  /**
   * @remarks
   * The file import status. Valid values:
   * 
   * - INSERT_ERROR: The file import failed.
   * - RUNNING: The file is being imported.
   * - DELETED: The file is deleted.
   * - FINISH: The file is imported.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  /**
   * @remarks
   * The sentence separator.
   * 
   * @example
   * " "
   */
  separator?: string;
  static names(): { [key: string]: string } {
    return {
      chunkMode: 'ChunkMode',
      chunkSize: 'ChunkSize',
      code: 'Code',
      documentType: 'DocumentType',
      enableHeaders: 'EnableHeaders',
      gmtModified: 'GmtModified',
      id: 'Id',
      message: 'Message',
      metaExtractInfo: 'MetaExtractInfo',
      name: 'Name',
      overlapSize: 'OverlapSize',
      size: 'Size',
      sourceId: 'SourceId',
      status: 'Status',
      separator: 'separator',
    };
  }

  static types(): { [key: string]: any } {
    return {
      chunkMode: 'string',
      chunkSize: 'string',
      code: 'string',
      documentType: 'string',
      enableHeaders: 'string',
      gmtModified: 'number',
      id: 'string',
      message: 'string',
      metaExtractInfo: 'string',
      name: 'string',
      overlapSize: 'string',
      size: 'number',
      sourceId: 'string',
      status: 'string',
      separator: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIndexFileDetailsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of files in the knowledge base. The files are sorted in descending order of import time, which is consistent with the console.
   */
  documents?: ListIndexFileDetailsResponseBodyDataDocuments[];
  /**
   * @remarks
   * The knowledge base ID.
   * 
   * @example
   * 79c0alxxxx
   */
  indexId?: string;
  /**
   * @remarks
   * The page number returned.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries returned per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of returned entries.
   * 
   * @example
   * 2437
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      documents: 'Documents',
      indexId: 'IndexId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      documents: { 'type': 'array', 'itemType': ListIndexFileDetailsResponseBodyDataDocuments },
      indexId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.documents)) {
      $dara.Model.validateArray(this.documents);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIndexFileDetailsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * InvalidParameter
   */
  code?: string;
  /**
   * @remarks
   * The business data field.
   */
  data?: ListIndexFileDetailsResponseBodyData;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * Required parameter(%s) missing or invalid, please check the request parameters.
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 35A267BF-xxxx-54DB-8394-AA3B0742D833
   */
  requestId?: string;
  /**
   * @remarks
   * The status code returned.
   * 
   * @example
   * 200
   */
  status?: string;
  /**
   * @remarks
   * Indicates whether the call was successful. Valid values:
   * 
   * - true: The call was successful.
   * - false: The call failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      status: 'Status',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ListIndexFileDetailsResponseBodyData,
      message: 'string',
      requestId: 'string',
      status: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

