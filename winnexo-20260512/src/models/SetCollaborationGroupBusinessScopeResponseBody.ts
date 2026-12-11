// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetCollaborationGroupBusinessScopeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. Returns the string 200 upon success, or an error code to identify the cause upon failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The ID of the collaboration space, such as cg_123456.
   * 
   * @example
   * cg_123456
   */
  collaborationGroupId?: string;
  /**
   * @remarks
   * The synchronization status of row and column permission mappings.
   * 
   * @example
   * MAPPED
   */
  mappingStatus?: string;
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
   * The tracking ID of the request, used to troubleshoot call issues.
   * 
   * @example
   * 01900000-0000-7000-8000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * The version of the business scope after saving.
   * 
   * @example
   * 1
   */
  scopeVersion?: number;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      collaborationGroupId: 'collaborationGroupId',
      mappingStatus: 'mappingStatus',
      message: 'message',
      requestId: 'requestId',
      scopeVersion: 'scopeVersion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      collaborationGroupId: 'string',
      mappingStatus: 'string',
      message: 'string',
      requestId: 'string',
      scopeVersion: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

