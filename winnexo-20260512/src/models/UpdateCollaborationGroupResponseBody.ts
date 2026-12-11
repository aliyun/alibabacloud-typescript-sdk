// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCollaborationGroupResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. Returns the string 200 upon success. Use the error code to identify the cause upon failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The ID of the collaboration workspace, such as cg_123456.
   * 
   * @example
   * cg_123456
   */
  collaborationGroupId?: string;
  /**
   * @remarks
   * The current workspace goal. Empty if not set.
   * 
   * @example
   * Follow up on key opportunities weekly
   */
  goal?: string;
  /**
   * @remarks
   * The description of the business execution result. Contains a description for the caller to locate the cause upon failure.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The current workspace name.
   * 
   * @example
   * Sales collaboration workspace
   */
  name?: string;
  /**
   * @remarks
   * The tracking ID of the request, used to troubleshoot call issues.
   * 
   * @example
   * 01900000-0000-7000-8000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * The optimistic locking version of the workspace main table.
   * 
   * @example
   * 2
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      collaborationGroupId: 'collaborationGroupId',
      goal: 'goal',
      message: 'message',
      name: 'name',
      requestId: 'requestId',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      collaborationGroupId: 'string',
      goal: 'string',
      message: 'string',
      name: 'string',
      requestId: 'string',
      version: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

