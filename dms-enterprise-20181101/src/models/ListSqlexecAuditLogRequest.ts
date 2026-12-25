// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSQLExecAuditLogRequest extends $dara.Model {
  /**
   * @remarks
   * The end time of the operation.
   * > You can enter a fuzzy end time. The time format is YYYY-MM-DD hh:mm:ss. Keep the interval between the start time and the end time within one day to facilitate paginated retrieval and improve efficiency.
   * 
   * This parameter is required.
   * 
   * @example
   * 2021-11-08 11:00:00
   */
  endTime?: string;
  /**
   * @remarks
   * The execution status. Valid values:
   * - **-1**: Execution failed.
   * - **0**: Not executed.
   * - **2**: Executing.
   * - **-2**: Canceled.
   * - **1**: Execution succeeded.
   * 
   * @example
   * 1
   */
  execState?: string;
  /**
   * @remarks
   * The nickname of the operator.
   * 
   * @example
   * test_OpUserName
   */
  opUserName?: string;
  /**
   * @remarks
   * The starting page number. Enter a valid page number. If the page number exceeds the total number of pages, the total number of records may not be 0, but the operation audit log list may be empty.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Maximum value: 100.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The search name.
   * > You can enter a database name as the search name. For instance-level SQL operations, you can enter an instance name.
   * 
   * @example
   * test_SearchName
   */
  searchName?: string;
  /**
   * @remarks
   * The SQL type. Valid values for common SQL types:
   * - **SELECT**: Query.
   * - **INSERT**: Insert.
   * - **DELETE**: Delete.
   * - **CREATE_TABLE**: Create a table.
   * 
   * > You can view more SQL type values in **Operation Audit** > **SQL Type** at the top of the console page.
   * 
   * @example
   * SELECT
   */
  sqlType?: string;
  /**
   * @remarks
   * The start time of the operation.
   * 
   * > You can enter a fuzzy start time. The time format is YYYY-MM-DD hh:mm:ss.
   * 
   * This parameter is required.
   * 
   * @example
   * 2021-11-08 11:04:00
   */
  startTime?: string;
  /**
   * @remarks
   * The tenant ID. You can call the [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) operation to obtain the value of this parameter.
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      execState: 'ExecState',
      opUserName: 'OpUserName',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      searchName: 'SearchName',
      sqlType: 'SqlType',
      startTime: 'StartTime',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      execState: 'string',
      opUserName: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      searchName: 'string',
      sqlType: 'string',
      startTime: 'string',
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

