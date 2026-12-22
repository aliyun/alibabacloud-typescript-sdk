// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ClusterStateChangeReason extends $dara.Model {
  /**
   * @remarks
   * The status code. Valid values:
   * - UserRequest: User request.
   * - OutOfStock: The requested ECS instance type is out of stock.
   * - NotAuthorized: Unauthorized.
   * - QuotaExceeded: Quota exceeded.
   * - OperationDenied: Operation denied.
   * - AccountException: Account exception.
   * - NodeFailure: ECS node failure.
   * - BootstrapFailure: Bootstrap failure.
   * - ValidationFail: Business logic validation failure.
   * - ServiceFailure: Dependent service failure.
   * - InternalError: Internal error.
   * 
   * @example
   * OutOfStock
   */
  code?: string;
  /**
   * @remarks
   * The status change message.
   * 
   * @example
   * The requested resource is sold out in the specified zone, try other types of resources or other regions and zones.
   */
  message?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

