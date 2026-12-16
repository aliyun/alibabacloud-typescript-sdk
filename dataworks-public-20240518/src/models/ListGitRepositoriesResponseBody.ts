// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListGitRepositoriesResponseBodyPagingInfoGitRepositoriesManagedBranches extends $dara.Model {
  /**
   * @remarks
   * The name of the system branch.
   * 
   * @example
   * example
   */
  name?: string;
  /**
   * @remarks
   * The role of the branch. Only SystemSave is supported in this batch.
   * 
   * @example
   * example
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGitRepositoriesResponseBodyPagingInfoGitRepositories extends $dara.Model {
  /**
   * @remarks
   * The code synchronization status.
   * 
   * @example
   * example
   */
  codeSyncStatus?: string;
  /**
   * @remarks
   * The connection configuration in JSON format. The private key is always masked as ******.
   * 
   * @example
   * example
   */
  connectionProperties?: string;
  /**
   * @remarks
   * The connection and authentication mode.
   * 
   * @example
   * example
   */
  connectionPropertiesMode?: string;
  /**
   * @remarks
   * The creation time. Unit: milliseconds.
   * 
   * @example
   * 1
   */
  createTime?: number;
  /**
   * @remarks
   * The creator.
   * 
   * @example
   * example
   */
  creator?: string;
  /**
   * @remarks
   * The ID of the code repository configuration.
   * 
   * @example
   * example
   */
  id?: string;
  /**
   * @remarks
   * The branches managed by the system.
   * 
   * @example
   * example
   */
  managedBranches?: ListGitRepositoriesResponseBodyPagingInfoGitRepositoriesManagedBranches[];
  /**
   * @remarks
   * The reason why synchronization failed to start.
   * 
   * @example
   * example
   */
  message?: string;
  /**
   * @remarks
   * The modifier.
   * 
   * @example
   * example
   */
  modifier?: string;
  /**
   * @remarks
   * The modification time. Unit: milliseconds.
   * 
   * @example
   * 1
   */
  modifyTime?: number;
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * 1
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      codeSyncStatus: 'CodeSyncStatus',
      connectionProperties: 'ConnectionProperties',
      connectionPropertiesMode: 'ConnectionPropertiesMode',
      createTime: 'CreateTime',
      creator: 'Creator',
      id: 'Id',
      managedBranches: 'ManagedBranches',
      message: 'Message',
      modifier: 'Modifier',
      modifyTime: 'ModifyTime',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      codeSyncStatus: 'string',
      connectionProperties: 'string',
      connectionPropertiesMode: 'string',
      createTime: 'number',
      creator: 'string',
      id: 'string',
      managedBranches: { 'type': 'array', 'itemType': ListGitRepositoriesResponseBodyPagingInfoGitRepositoriesManagedBranches },
      message: 'string',
      modifier: 'string',
      modifyTime: 'number',
      projectId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.managedBranches)) {
      $dara.Model.validateArray(this.managedBranches);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGitRepositoriesResponseBodyPagingInfo extends $dara.Model {
  /**
   * @remarks
   * The list of resources on the current page.
   * 
   * @example
   * example
   */
  gitRepositories?: ListGitRepositoriesResponseBodyPagingInfoGitRepositories[];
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
      gitRepositories: 'GitRepositories',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gitRepositories: { 'type': 'array', 'itemType': ListGitRepositoriesResponseBodyPagingInfoGitRepositories },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.gitRepositories)) {
      $dara.Model.validateArray(this.gitRepositories);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGitRepositoriesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination information.
   * 
   * @example
   * example
   */
  pagingInfo?: ListGitRepositoriesResponseBodyPagingInfo;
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
      pagingInfo: ListGitRepositoriesResponseBodyPagingInfo,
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

