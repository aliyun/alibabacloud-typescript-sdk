// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListGitMergeRequestFileDetailsRequest extends $dara.Model {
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
   * The configuration identifier of the repository to which the merge request belongs.
   * 
   * This parameter is required.
   * 
   * @example
   * 8b723a9e8bd443af920b77e39aeb4f63
   */
  gitRepositoryId?: string;
  /**
   * @remarks
   * The comma-separated logical identifiers of the objects. You can specify up to 50 identifiers at a time.
   * 
   * This parameter is required.
   * 
   * @example
   * example
   */
  logicalNames?: string;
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
  static names(): { [key: string]: string } {
    return {
      gitMergeRequestId: 'GitMergeRequestId',
      gitRepositoryId: 'GitRepositoryId',
      logicalNames: 'LogicalNames',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gitMergeRequestId: 'string',
      gitRepositoryId: 'string',
      logicalNames: 'string',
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

