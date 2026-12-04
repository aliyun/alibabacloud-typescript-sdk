// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckRamRoleResponseBody extends $dara.Model {
  /**
   * @remarks
   * The check result. A value of true indicates that MaxCompute can assume the specified role. A value of false indicates that MaxCompute cannot assume the role.
   */
  data?: boolean;
  /**
   * @remarks
   * The ID of the request. You can use the request ID to query request logs and troubleshoot issues.
   * 
   * @example
   * A9E5C7F4-42AC-4FFA-9019-B6B2B57983EF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: 'boolean',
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

