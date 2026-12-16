// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetGitRepositoryLogRequest extends $dara.Model {
  /**
   * @remarks
   * The Git repository configuration ID.
   * 
   * This parameter is required.
   * 
   * @example
   * example
   */
  gitRepositoryId?: string;
  /**
   * @remarks
   * The number of bytes to read, up to 256 KB.
   * 
   * @example
   * 1
   */
  length?: number;
  /**
   * @remarks
   * The starting byte offset.
   * 
   * @example
   * 1
   */
  offset?: number;
  /**
   * @remarks
   * The workspace ID, used for execution context and permission validation.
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
      length: 'Length',
      offset: 'Offset',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gitRepositoryId: 'string',
      length: 'number',
      offset: 'number',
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

