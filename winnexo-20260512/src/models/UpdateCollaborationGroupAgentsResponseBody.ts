// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCollaborationGroupAgentsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The complete list of technical names of the digital employees after the update.
   * 
   * @example
   * ["sales_assistant"]
   */
  agentNames?: string[];
  /**
   * @remarks
   * The business status code. A string value of 200 is returned for success. For failures, use the error code to identify the cause.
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
   * The description of the business execution result. For failures, this field contains a description to help the caller locate the cause.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The tracking ID of the request, which is used to troubleshoot call issues.
   * 
   * @example
   * 01900000-0000-7000-8000-000000000001
   */
  requestId?: string;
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
      agentNames: 'agentNames',
      code: 'code',
      collaborationGroupId: 'collaborationGroupId',
      message: 'message',
      requestId: 'requestId',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentNames: { 'type': 'array', 'itemType': 'string' },
      code: 'string',
      collaborationGroupId: 'string',
      message: 'string',
      requestId: 'string',
      version: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.agentNames)) {
      $dara.Model.validateArray(this.agentNames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

