// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class NodeGroupStateChangeReason extends $dara.Model {
  /**
   * @remarks
   * The status code. Valid values:
   * - UserRequest: The change is triggered by a user request.
   * - OutOfStock: The requested ECS instance type is out of stock.
   * - NotAuthorized: You are not authorized.
   * - QuotaExceeded: The quota is exceeded.
   * - OperationDenied: The operation is denied.
   * - AccountException: An account exception occurred.
   * - NodeFailure: An ECS node failure occurred.
   * - BootstrapFailure: The bootstrap failed.
   * - ValidationFail: Business logic validation failed.
   * - ServiceFailure: A dependent service failed.
   * - InternalError: An internal error occurred.
   * 
   * @example
   * UserRequest
   */
  code?: string;
  /**
   * @remarks
   * The detailed description of the status change.
   * 
   * @example
   * The instance type is required.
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

