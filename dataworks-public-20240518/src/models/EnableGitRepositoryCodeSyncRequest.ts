// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableGitRepositoryCodeSyncRequest extends $dara.Model {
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
      id: 'Id',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

