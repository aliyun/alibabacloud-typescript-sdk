// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListGitMergeRequestChangesResponseBodyPagingInfoChanges extends $dara.Model {
  /**
   * @remarks
   * The node command.
   * 
   * @example
   * example
   */
  command?: string;
  /**
   * @remarks
   * The logical identifier of the object.
   * 
   * @example
   * example
   */
  logicalName?: string;
  /**
   * @remarks
   * The object name after the change.
   * 
   * @example
   * example
   */
  name?: string;
  /**
   * @remarks
   * The UUID of the object. This parameter may be empty.
   * 
   * @example
   * example
   */
  objectId?: string;
  /**
   * @remarks
   * The operation type. Valid values: Add, Modify, Delete, and Rename.
   * 
   * @example
   * example
   */
  opType?: string;
  /**
   * @remarks
   * The original object name.
   * 
   * @example
   * example
   */
  originalName?: string;
  /**
   * @remarks
   * The original path.
   * 
   * @example
   * example
   */
  originalPath?: string;
  /**
   * @remarks
   * The path after the change.
   * 
   * @example
   * example
   */
  path?: string;
  /**
   * @remarks
   * The root directory of the scenario to which the object belongs.
   * 
   * @example
   * example
   */
  rootDirectory?: string;
  static names(): { [key: string]: string } {
    return {
      command: 'Command',
      logicalName: 'LogicalName',
      name: 'Name',
      objectId: 'ObjectId',
      opType: 'OpType',
      originalName: 'OriginalName',
      originalPath: 'OriginalPath',
      path: 'Path',
      rootDirectory: 'RootDirectory',
    };
  }

  static types(): { [key: string]: any } {
    return {
      command: 'string',
      logicalName: 'string',
      name: 'string',
      objectId: 'string',
      opType: 'string',
      originalName: 'string',
      originalPath: 'string',
      path: 'string',
      rootDirectory: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGitMergeRequestChangesResponseBodyPagingInfo extends $dara.Model {
  /**
   * @remarks
   * The list of resources on the current page.
   * 
   * @example
   * example
   */
  changes?: ListGitMergeRequestChangesResponseBodyPagingInfoChanges[];
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 1
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of entries.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      changes: 'Changes',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      changes: { 'type': 'array', 'itemType': ListGitMergeRequestChangesResponseBodyPagingInfoChanges },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.changes)) {
      $dara.Model.validateArray(this.changes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGitMergeRequestChangesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The paging information.
   * 
   * @example
   * example
   */
  pagingInfo?: ListGitMergeRequestChangesResponseBodyPagingInfo;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * request-id
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      pagingInfo: 'PagingInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pagingInfo: ListGitMergeRequestChangesResponseBodyPagingInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(this.pagingInfo && typeof (this.pagingInfo as any).validate === 'function') {
      (this.pagingInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

