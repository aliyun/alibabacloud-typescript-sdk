// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMetaTableDetailInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The user ID of the API caller.
   * 
   * @example
   * 12345
   */
  realLoginUserUid?: string;
  /**
   * @remarks
   * The GUID of the table in DMS.
   * 
   * > - For a logical database, call the [ListLogicTables](https://help.aliyun.com/document_detail/141875.html) operation and set the ReturnGuid parameter to true.
   * >
   * > - For a physical database, call the [ListTables](https://help.aliyun.com/document_detail/141878.html) operation and set the ReturnGuid parameter to true.
   * 
   * This parameter is required.
   * 
   * @example
   * IDB_L_9032.db-test.yuyang_test
   */
  tableGuid?: string;
  /**
   * @remarks
   * The tenant ID.
   * 
   * > You can find the tenant ID by hovering over your profile picture in the upper-right corner of the console. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 123
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      realLoginUserUid: 'RealLoginUserUid',
      tableGuid: 'TableGuid',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      realLoginUserUid: 'string',
      tableGuid: 'string',
      tid: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

