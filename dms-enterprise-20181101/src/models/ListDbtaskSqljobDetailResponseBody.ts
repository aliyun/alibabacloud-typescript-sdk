// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDBTaskSQLJobDetailResponseBodyDBTaskSQLJobDetailList extends $dara.Model {
  /**
   * @remarks
   * The number of rows affected by the SQL execution.
   * 
   * @example
   * 0
   */
  affectRows?: number;
  /**
   * @remarks
   * The SQL statement that is currently being executed.
   * 
   * @example
   * update a set id = 1 where id  = 1;
   */
  currentSql?: string;
  /**
   * @remarks
   * The ID of the physical database.
   * 
   * @example
   * 1988****
   */
  dbId?: number;
  /**
   * @remarks
   * The end time of the SQL execution.
   * 
   * @example
   * 2021-12-16 00:00:01
   */
  endTime?: string;
  /**
   * @remarks
   * The number of executions.
   * 
   * @example
   * 1
   */
  executeCount?: number;
  /**
   * @remarks
   * The ID of the SQL task detail.
   * 
   * @example
   * 24723****
   */
  jobDetailId?: number;
  /**
   * @remarks
   * The ID of the SQL task.
   * 
   * @example
   * 1276****
   */
  jobId?: number;
  /**
   * @remarks
   * The log details.
   * 
   * @example
   * log_info
   */
  log?: string;
  /**
   * @remarks
   * Indicates whether the database is a logical database. Valid values:
   * - **true**: The database is a logical database.
   * - **false**: The database is a physical database.
   * 
   * @example
   * false
   */
  logic?: boolean;
  /**
   * @remarks
   * Indicates whether the execution of the SQL script was skipped. Valid values:
   * - **true**: The execution was skipped.
   * - **false**: The execution was not skipped.
   * 
   * @example
   * false
   */
  skip?: boolean;
  /**
   * @remarks
   * The ID of the SQL task detail.
   * 
   * @example
   * 24723****
   */
  sqlId?: number;
  /**
   * @remarks
   * The type of the SQL statement, such as DELETE, UPDATE, or ALTER_TABLE.
   * 
   * @example
   * CREATE_TABLE
   */
  sqlType?: string;
  /**
   * @remarks
   * The start time of the SQL execution.
   * 
   * @example
   * 2021-12-16 00:00:00
   */
  startTime?: string;
  /**
   * @remarks
   * The status of the SQL task detail. Valid values:
   * - **INIT**: Initialized.
   * - **PENDING**: Pending capture.
   * - **BE_SCHEDULED**: Pending scheduling.
   * - **FAIL**: Execution failed.
   * - **SUCCESS**: Execution succeeded.
   * - **PAUSE**: Paused.
   * - **DELETE**: Deleted.
   * - **RUNNING**: Executing.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The execution duration of the SQL statement, in milliseconds.
   * 
   * @example
   * 38
   */
  timeDelay?: number;
  static names(): { [key: string]: string } {
    return {
      affectRows: 'AffectRows',
      currentSql: 'CurrentSql',
      dbId: 'DbId',
      endTime: 'EndTime',
      executeCount: 'ExecuteCount',
      jobDetailId: 'JobDetailId',
      jobId: 'JobId',
      log: 'Log',
      logic: 'Logic',
      skip: 'Skip',
      sqlId: 'SqlId',
      sqlType: 'SqlType',
      startTime: 'StartTime',
      status: 'Status',
      timeDelay: 'TimeDelay',
    };
  }

  static types(): { [key: string]: any } {
    return {
      affectRows: 'number',
      currentSql: 'string',
      dbId: 'number',
      endTime: 'string',
      executeCount: 'number',
      jobDetailId: 'number',
      jobId: 'number',
      log: 'string',
      logic: 'boolean',
      skip: 'boolean',
      sqlId: 'number',
      sqlType: 'string',
      startTime: 'string',
      status: 'string',
      timeDelay: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDBTaskSQLJobDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of SQL task details.
   */
  DBTaskSQLJobDetailList?: ListDBTaskSQLJobDetailResponseBodyDBTaskSQLJobDetailList[];
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * MissingJobId
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * JobId is mandatory for this action.
   */
  errorMessage?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 3F044E33-FE09-58F1-8C61-A0F612EC****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * - **true**: The request was successful.
   * - **false**: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of SQL tasks.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      DBTaskSQLJobDetailList: 'DBTaskSQLJobDetailList',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBTaskSQLJobDetailList: { 'type': 'array', 'itemType': ListDBTaskSQLJobDetailResponseBodyDBTaskSQLJobDetailList },
      errorCode: 'string',
      errorMessage: 'string',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.DBTaskSQLJobDetailList)) {
      $dara.Model.validateArray(this.DBTaskSQLJobDetailList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

