// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDataImportSQLPreCheckDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The ticket ID. You can call the [ListOrders](https://help.aliyun.com/document_detail/144643.html) operation to obtain the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 11****
   */
  orderId?: number;
  /**
   * @remarks
   * The page number. Pages start from 1.
   * 
   * @example
   * 1
   */
  pageNumer?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The SQL type. Valid values for common SQL types:
   * - **SELECT**: query
   * - **INSERT**: insert
   * - **DELETE**: delete
   * - **CREATE_TABLE**: create table
   * 
   * > You can choose **Security and Specifications** > **Operation Audit** in the top navigation bar to view more SQL types.
   * 
   * @example
   * INSERT
   */
  sqlType?: string;
  /**
   * @remarks
   * The ticket status. If you do not specify this parameter, all statuses are selected by default. Valid values:
   * - **INIT**: Initialized.
   * - **RUNNING**: Running.
   * - **SUCCESS**: Completed.
   * - **TIMEOUT**: Timed out and skipped.
   * - **FAIL**: Failed.
   * 
   * @example
   * SUCCESS
   */
  statusCode?: string;
  /**
   * @remarks
   * The tenant ID. You can call the [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) or [ListUserTenants](https://help.aliyun.com/document_detail/198074.html) operation to obtain the value of this parameter.
   * 
   * @example
   * 1
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      orderId: 'OrderId',
      pageNumer: 'PageNumer',
      pageSize: 'PageSize',
      sqlType: 'SqlType',
      statusCode: 'StatusCode',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      orderId: 'number',
      pageNumer: 'number',
      pageSize: 'number',
      sqlType: 'string',
      statusCode: 'string',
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

