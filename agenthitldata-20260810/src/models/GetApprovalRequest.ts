// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetApprovalRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the approval request. The ID can be up to 128 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * APR-cn-hangzhou-00000000-0000-4000-8000-000000000001
   */
  approvalReqId?: string;
  static names(): { [key: string]: string } {
    return {
      approvalReqId: 'ApprovalReqId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      approvalReqId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

