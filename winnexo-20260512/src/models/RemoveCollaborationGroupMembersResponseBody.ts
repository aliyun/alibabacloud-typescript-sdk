// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveCollaborationGroupMembersResponseBody extends $dara.Model {
  /**
   * @remarks
   * The actual number of human members added or removed.
   * 
   * @example
   * 1
   */
  affectedCount?: number;
  /**
   * @remarks
   * The business status code. A value of 200 indicates success. If the request fails, an error code is returned to identify the cause.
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
   * The description of the business execution result. If the request fails, this field contains a description to help the caller identify the cause.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The tracking ID of the request, which is used to troubleshoot issues.
   * 
   * @example
   * 01900000-0000-7000-8000-000000000001
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      affectedCount: 'affectedCount',
      code: 'code',
      collaborationGroupId: 'collaborationGroupId',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      affectedCount: 'number',
      code: 'string',
      collaborationGroupId: 'string',
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

