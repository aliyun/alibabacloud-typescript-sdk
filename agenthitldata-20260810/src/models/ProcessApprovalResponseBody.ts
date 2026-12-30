// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ProcessApprovalResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request. The ID is used to correlate requests and troubleshoot issues.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000002
   */
  requestId?: string;
  /**
   * @remarks
   * The approval status after the action is performed. Valid values:
   * - APPROVED: The ticket is approved.
   * - REJECTED: The ticket is rejected.
   * - RECALLED: The ticket is recalled.
   * 
   * @example
   * APPROVED
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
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

