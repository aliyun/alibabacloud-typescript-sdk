// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateGitMergeRequestRequest extends $dara.Model {
  /**
   * @remarks
   * The code repository configuration identifier.
   * 
   * This parameter is required.
   * 
   * @example
   * example
   */
  gitRepositoryId?: string;
  /**
   * @remarks
   * The workspace identifier used for execution context and permission validation.
   * 
   * This parameter is required.
   * 
   * @example
   * 12345
   */
  projectId?: number;
  /**
   * @remarks
   * The source feature branch name.
   * 
   * This parameter is required.
   * 
   * @example
   * example
   */
  sourceBranchName?: string;
  static names(): { [key: string]: string } {
    return {
      gitRepositoryId: 'GitRepositoryId',
      projectId: 'ProjectId',
      sourceBranchName: 'SourceBranchName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gitRepositoryId: 'string',
      projectId: 'number',
      sourceBranchName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

