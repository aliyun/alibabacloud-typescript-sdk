// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateProjectStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The target status of the project. Set this parameter to READONLY to set the project to read-only. Set this parameter to AVAILABLE to restore a user-frozen project. If you specify FROZEN, the project is frozen by the user and the status is recorded as FROZEN_BY_USER. You cannot use this API operation to unfreeze a project that is frozen by the system.
   * 
   * @example
   * READONLY
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

