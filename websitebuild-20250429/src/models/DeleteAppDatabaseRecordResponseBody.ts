// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAppDatabaseRecordResponseBodyData extends $dara.Model {
  alreadyDeleted?: boolean;
  deleted?: boolean;
  deletedAt?: string;
  id?: string;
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
  code?: string;
  data?: DeleteAppDatabaseRecordResponseBodyData;
  message?: string;
  requestId?: string;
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

