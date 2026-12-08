// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetDBInstancePlanStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error message.
   * 
   * This parameter is returned only when the API call fails.
   * 
   * @example
   * Sample error message
   */
  errorMessage?: string;
  /**
   * @remarks
   * The plan ID.
   * 
   * @example
   * 1234
   */
  planId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 34b32a0a-08ef-4a87-b6be-cdd988888888
   */
  requestId?: string;
  /**
   * @remarks
   * The execution status of the API operation.
   * 
   * If the call is successful, **success** is returned. If the call fails, this parameter is not returned.
   * 
   * @example
   * success
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      errorMessage: 'ErrorMessage',
      planId: 'PlanId',
      requestId: 'RequestId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorMessage: 'string',
      planId: 'string',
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

