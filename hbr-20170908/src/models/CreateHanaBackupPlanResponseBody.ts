// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateHanaBackupPlanResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code. A value of 200 indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The return message. A value of successful is returned for a successful request, and an error message is returned for a failed request.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The ID of the backup plan.
   * 
   * @example
   * pl-000756jdlk2zmqig2nea
   */
  planId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 33AA3AAE-89E1-5D3A-A51D-0C0A80850F68
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * 
   * - true: Successful.
   * - false: Failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      planId: 'PlanId',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      planId: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

