// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListGitMergeRequestsResponseBodyPagingInfoGitMergeRequests extends $dara.Model {
  /**
   * @remarks
   * The list of conflicting objects.
   * 
   * @example
   * ["daily_orders:a4df0dcc"]
   */
  conflicts?: string[];
  /**
   * @remarks
   * The time when the merge request was created. Unit: milliseconds.
   * 
   * @example
   * 1
   */
  createTime?: number;
  /**
   * @remarks
   * The creator of the merge request.
   * 
   * @example
   * example
   */
  creator?: string;
  /**
   * @remarks
   * The time when the merge execution ended. The value is a UNIX timestamp in milliseconds. This field is empty if the end time is not recorded.
   * 
   * @example
   * 1720000060000
   */
  finishTime?: number;
  /**
   * @remarks
   * The ID of the code repository configuration to which the merge request belongs.
   * 
   * @example
   * example
   */
  gitRepositoryId?: string;
  /**
   * @remarks
   * The merge request ID.
   * 
   * @example
   * example
   */
  id?: string;
  /**
   * @remarks
   * The reason for the failure.
   * 
   * @example
   * example
   */
  message?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * 1
   */
  projectId?: number;
  /**
   * @remarks
   * The source commit anchored for preview.
   * 
   * @example
   * example
   */
  sourceBranchCommitId?: string;
  /**
   * @remarks
   * The name of the source branch.
   * 
   * @example
   * example
   */
  sourceBranchName?: string;
  /**
   * @remarks
   * The status of the merge request.
   * 
   * @example
   * example
   */
  status?: string;
  /**
   * @remarks
   * The target commit anchored for preview.
   * 
   * @example
   * example
   */
  targetBranchCommitId?: string;
  /**
   * @remarks
   * The target branch name saved by the system.
   * 
   * @example
   * example
   */
  targetBranchName?: string;
  static names(): { [key: string]: string } {
    return {
      conflicts: 'Conflicts',
      createTime: 'CreateTime',
      creator: 'Creator',
      finishTime: 'FinishTime',
      gitRepositoryId: 'GitRepositoryId',
      id: 'Id',
      message: 'Message',
      projectId: 'ProjectId',
      sourceBranchCommitId: 'SourceBranchCommitId',
      sourceBranchName: 'SourceBranchName',
      status: 'Status',
      targetBranchCommitId: 'TargetBranchCommitId',
      targetBranchName: 'TargetBranchName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conflicts: { 'type': 'array', 'itemType': 'string' },
      createTime: 'number',
      creator: 'string',
      finishTime: 'number',
      gitRepositoryId: 'string',
      id: 'string',
      message: 'string',
      projectId: 'number',
      sourceBranchCommitId: 'string',
      sourceBranchName: 'string',
      status: 'string',
      targetBranchCommitId: 'string',
      targetBranchName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.conflicts)) {
      $dara.Model.validateArray(this.conflicts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGitMergeRequestsResponseBodyPagingInfo extends $dara.Model {
  /**
   * @remarks
   * The resources on the current page.
   * 
   * @example
   * example
   */
  gitMergeRequests?: ListGitMergeRequestsResponseBodyPagingInfoGitMergeRequests[];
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
      gitMergeRequests: 'GitMergeRequests',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gitMergeRequests: { 'type': 'array', 'itemType': ListGitMergeRequestsResponseBodyPagingInfoGitMergeRequests },
      pageNumber: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.gitMergeRequests)) {
      $dara.Model.validateArray(this.gitMergeRequests);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListGitMergeRequestsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The pagination information.
   * 
   * @example
   * example
   */
  pagingInfo?: ListGitMergeRequestsResponseBodyPagingInfo;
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
      pagingInfo: ListGitMergeRequestsResponseBodyPagingInfo,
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

