// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryUserMinutesPermissionResponseBody extends $dara.Model {
  hasPermission?: boolean;
  /**
   * @example
   * 0FAAEC9C-C6C8-5C87-AF8E-1195889BBXXX
   */
  requestId?: string;
  roleType?: string;
  staffId?: string;
  taskUuid?: string;
  /**
   * @example
   * 0FAAEC9C-C6C8-5C87-AF8E-1195889BBXXX
   */
  vendorRequestId?: string;
  /**
   * @example
   * dingtalk
   */
  vendorType?: string;
  static names(): { [key: string]: string } {
    return {
      hasPermission: 'hasPermission',
      requestId: 'requestId',
      roleType: 'roleType',
      staffId: 'staffId',
      taskUuid: 'taskUuid',
      vendorRequestId: 'vendorRequestId',
      vendorType: 'vendorType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hasPermission: 'boolean',
      requestId: 'string',
      roleType: 'string',
      staffId: 'string',
      taskUuid: 'string',
      vendorRequestId: 'string',
      vendorType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

