// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAppDatabaseRecordResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the record was already soft-deleted before the request. Repeated deletions do not update the version or deletion time.
   * 
   * @example
   * false
   */
  alreadyDeleted?: boolean;
  /**
   * @remarks
   * Indicates whether the soft delete operation is performed in the current request.
   * 
   * @example
   * true
   */
  deleted?: boolean;
  /**
   * @remarks
   * The time when the record was first soft-deleted.
   * 
   * @example
   * 2026-12-15T08:30:20Z
   */
  deletedAt?: string;
  /**
   * @remarks
   * The UUID of the processed record.
   * 
   * @example
   * c45ac3e8-e885-4b8f-91c9-b5b9a3103c21
   */
  id?: string;
  /**
   * @remarks
   * The version number of the record after the operation is completed. You can use this version number for the next version check.
   * 
   * @example
   * 3
   */
  revision?: number;
  static names(): { [key: string]: string } {
    return {
      alreadyDeleted: 'AlreadyDeleted',
      deleted: 'Deleted',
      deletedAt: 'DeletedAt',
      id: 'Id',
      revision: 'Revision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alreadyDeleted: 'boolean',
      deleted: 'boolean',
      deletedAt: 'string',
      id: 'string',
      revision: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DeleteAppDatabaseRecordResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code returned when the request fails.
   * 
   * @example
   * SITE_ACCESS_DENIED
   */
  code?: string;
  /**
   * @remarks
   * The result of soft deleting the site content record.
   */
  data?: DeleteAppDatabaseRecordResponseBodyData;
  /**
   * @remarks
   * The error message returned when the request fails.
   * 
   * @example
   * No permission to access the target site
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request. You can use this ID for troubleshooting.
   * 
   * @example
   * 2BF206B1-8ACB-48D1-9578-3BEF56881FC9
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. For batch operations, also check the processing result of each record.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: DeleteAppDatabaseRecordResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

