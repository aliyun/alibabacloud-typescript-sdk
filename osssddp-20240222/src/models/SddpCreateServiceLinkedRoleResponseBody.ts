// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpCreateServiceLinkedRoleResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the service-linked role is successfully activated. A value of true indicates that the role is activated. A value of false indicates that the role is not activated.
   */
  hasPermission?: boolean;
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
      hasPermission: 'HasPermission',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hasPermission: 'boolean',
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

