// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCollaborationGroupResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. Returns the string 200 upon success. For failures, use the error code to identify the cause.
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
   * The description of the business execution result. For failures, it includes a description to help the caller identify the cause.
   * 
   * @example
   * success
   */
  message?: string;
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
   * The scope version. No business scope is configured during creation, so the version is 0.
   * 
   * @example
   * 1
   */
  scopeVersion?: number;
  /**
   * @remarks
   * The optimistic lock version of the workspace main table.
   * 
   * @example
   * 2
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      collaborationGroupId: 'collaborationGroupId',
      message: 'message',
      requestId: 'requestId',
      scopeVersion: 'scopeVersion',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      collaborationGroupId: 'string',
      message: 'string',
      requestId: 'string',
      scopeVersion: 'number',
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

