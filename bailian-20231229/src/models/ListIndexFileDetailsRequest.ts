// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIndexFileDetailsRequest extends $dara.Model {
  /**
   * @remarks
   * Filters the returned file detail list by file name. Default value: empty. This indicates that the results are not filtered by file name.
   * 
   * @example
   * Translation platform O&M document
   */
  documentName?: string;
  /**
   * @remarks
   * Filters the returned file list by file import status. Valid values:
   * 
   * - INSERT_ERROR: Index import failed.
   * - RUNNING: Index building in progress.
   * - DELETED: Deleted.
   * - FINISH: Index built successfully.
   * - PARSE_FAILED: Parsing failed.
   * - DOC_PARSING: Parsing in progress.
   * 
   * Default value: empty. This indicates that the results are not filtered by file import status.
   * 
   * @example
   * FINISH
   */
  documentStatus?: string;
  /**
   * @remarks
   * Specifies whether to enable fuzzy match for file names. This parameter is used together with the `DocumentName` parameter. Valid values:
   * 
   * - true: Enables fuzzy match for the returned file list based on file names.
   * - false: Disables fuzzy match and uses exact match based on file names.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  enableNameLike?: string;
  /**
   * @remarks
   * The list of file IDs to query. You can specify up to 100 file IDs in a single query.
   */
  fileIds?: string[];
  /**
   * @remarks
   * The knowledge base ID, which is the `Data.Id` value returned by the **CreateIndex** operation.
   * 
   * @example
   * 79c0alxxxx
   */
  indexId?: string;
  /**
   * @remarks
   * The page number to query. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * Specifies the number of files to return per page for a paged query. Maximum value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      documentName: 'DocumentName',
      documentStatus: 'DocumentStatus',
      enableNameLike: 'EnableNameLike',
      fileIds: 'FileIds',
      indexId: 'IndexId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      documentName: 'string',
      documentStatus: 'string',
      enableNameLike: 'string',
      fileIds: { 'type': 'array', 'itemType': 'string' },
      indexId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.fileIds)) {
      $dara.Model.validateArray(this.fileIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

