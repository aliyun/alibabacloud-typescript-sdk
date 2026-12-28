// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpCheckServiceLinkedRoleResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the service-linked role exists. Valid values:
   * - true: The role exists.
   * - false: The role does not exist.
   */
  exists?: boolean;
  /**
   * @remarks
   * The unique identifier of the request.
   * 
   * @example
   * 7C1D2A98-8B6C-4213-9139-861EDF84EE39
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      exists: 'Exists',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      exists: 'boolean',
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

