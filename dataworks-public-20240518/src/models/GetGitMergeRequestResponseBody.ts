// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetGitMergeRequestResponseBodyGitMergeRequest extends $dara.Model {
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
   * The creation time in milliseconds.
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
   * The time when the merge execution ends, represented as a UNIX timestamp in milliseconds. This field is empty if the end time has not been recorded.
   * 
   * @example
   * 1720000060000
   */
  finishTime?: number;
  /**
   * @remarks
   * The configuration ID of the associated Git repository.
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
   * The source commit ID used for preview anchoring.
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
   * The target commit ID used for preview anchoring.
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

export class GetGitMergeRequestResponseBody extends $dara.Model {
  /**
   * @remarks
   * The resource details.
   * 
   * @example
   * example
   */
  gitMergeRequest?: GetGitMergeRequestResponseBodyGitMergeRequest;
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
      gitMergeRequest: 'GitMergeRequest',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gitMergeRequest: GetGitMergeRequestResponseBodyGitMergeRequest,
      requestId: 'string',
    };
  }

  validate() {
    if(this.gitMergeRequest && typeof (this.gitMergeRequest as any).validate === 'function') {
      (this.gitMergeRequest as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

