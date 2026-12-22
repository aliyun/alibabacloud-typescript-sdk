// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StateChangeReason extends $dara.Model {
  /**
   * @remarks
   * The status code. Valid values:
   * - UserRequest: user request
   * - QuotaExceeded: quota exceeded
   * - InternalError: internal error
   * 
   * @example
   * MissingParameter
   */
  code?: string;
  /**
   * @remarks
   * The description.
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

