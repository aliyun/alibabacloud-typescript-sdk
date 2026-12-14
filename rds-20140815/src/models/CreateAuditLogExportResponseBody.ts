// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAuditLogExportResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the export task.
   * 
   * @example
   * example
   */
  exportId?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000000
   */
  requestId?: string;
  /**
   * @remarks
   * The task status. The value is usually PENDING after creation.
   * 
   * @example
   * READY
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      exportId: 'ExportId',
      requestId: 'RequestId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      exportId: 'string',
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

