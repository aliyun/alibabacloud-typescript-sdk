// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpCreateServiceLinkedRoleResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the service-linked role is successfully activated. Valid values:
   * - true: Activated.
   * - false: Not activated.
   */
  hasPermission?: boolean;
  /**
   * @remarks
   * The unique ID of the request. You can use the ID to query call records.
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

