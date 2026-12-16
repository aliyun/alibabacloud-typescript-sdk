// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExecGitMergeRequestRequest extends $dara.Model {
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
   * The resource identifier.
   * 
   * This parameter is required.
   * 
   * @example
   * example
   */
  id?: string;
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
      gitRepositoryId: 'GitRepositoryId',
      id: 'Id',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gitRepositoryId: 'string',
      id: 'string',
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

