// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PublishDashboardVersionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The unique identity of the request. This ID is used for Tracing Analysis and troubleshooting.
   * 
   * @example
   * 0A1B2C3D-4E5F-6789-ABCD-EF0123456789
   */
  requestId?: string;
  /**
   * @remarks
   * The incremented Revision of the dashboard after a successful publish. Pass this value as ExpectedRevision in subsequent write operations.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef.3
   */
  revision?: string;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      revision: 'Revision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      revision: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

