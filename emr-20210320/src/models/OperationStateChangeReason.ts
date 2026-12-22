// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OperationStateChangeReason extends $dara.Model {
  /**
   * @remarks
   * The operation status code. Valid values:
   * - UserRequest: user request
   * - OutOfStock: out of stock for the requested ECS instance type
   * - NotAuthorized: not authorized
   * - QuotaExceeded: quota exceeded
   * - OperationDenied: operation denied
   * - AccountException: account exception
   * - NodeFailure: ECS node failure
   * - BootstrapFailure: bootstrap failure
   * - ValidationFail: business logic validation failure
   * - ServiceFailure: dependent service failure
   * - InternalError: internal error
   * 
   * @example
   * OutOfStock
   */
  code?: string;
  /**
   * @remarks
   * The operation status change message.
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

