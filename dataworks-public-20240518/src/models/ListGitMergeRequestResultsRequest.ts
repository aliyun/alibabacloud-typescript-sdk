// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListGitMergeRequestResultsRequest extends $dara.Model {
  /**
   * @remarks
   * The merge request identifier.
   * 
   * This parameter is required.
   * 
   * @example
   * example
   */
  gitMergeRequestId?: string;
  /**
   * @remarks
   * The repository configuration identifier of the merge request.
   * 
   * This parameter is required.
   * 
   * @example
   * 8b723a9e8bd443af920b77e39aeb4f63
   */
  gitRepositoryId?: string;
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
   * The number of entries per page. Maximum value: 100.
   * 
   * @example
   * 1
   */
  pageSize?: number;
  /**
   * @remarks
   * The workspace identifier used for execution context and permission verification.
   * 
   * This parameter is required.
   * 
   * @example
   * 12345
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      gitMergeRequestId: 'GitMergeRequestId',
      gitRepositoryId: 'GitRepositoryId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gitMergeRequestId: 'string',
      gitRepositoryId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      projectId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

