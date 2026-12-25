// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDataCorrectPreCheckSQLResponseBodyPreCheckSQLList extends $dara.Model {
  /**
   * @remarks
   * The estimated number of affected rows.
   * 
   * @example
   * 0
   */
  affectRows?: number;
  /**
   * @remarks
   * The SQL statement.
   * 
   * @example
   * OPTIMIZE TABLE `Text_TableNames`
   */
  checkSQL?: string;
  /**
   * @remarks
   * The ID of the database.
   * 
   * @example
   * 1930****
   */
  dbId?: number;
  /**
   * @remarks
   * The query key for the details of SQL review and optimization suggestions. You can call the [GetSQLReviewOptimizeDetail](https://help.aliyun.com/document_detail/265977.html) operation based on this key to query the details of the SQL review and optimization suggestions.
   * 
   * @example
   * b9e771fc6ec247dea6d06a32c777****
   */
  SQLReviewQueryKey?: string;
  /**
   * @remarks
   * The SQL review status. Valid values:
   * - **WAITING**: Waiting for review.
   * - **RUNNING**: Reviewing.
   * - **IGNORE**: Review ignored.
   * - **PASS**: Review passed.
   * - **BLOCK**: Review failed.
   * 
   * @example
   * WAITING
   */
  sqlReviewStatus?: string;
  /**
   * @remarks
   * The type of the SQL statement, such as DELETE, UPDATE, or ALTER_TABLE.
   * 
   * @example
   * OPTIMIZE
   */
  sqlType?: string;
  /**
   * @remarks
   * The names of the tables involved in the data change.
   * 
   * @example
   * Text_TableNames
   */
  tableNames?: string;
  static names(): { [key: string]: string } {
    return {
      affectRows: 'AffectRows',
      checkSQL: 'CheckSQL',
      dbId: 'DbId',
      SQLReviewQueryKey: 'SQLReviewQueryKey',
      sqlReviewStatus: 'SqlReviewStatus',
      sqlType: 'SqlType',
      tableNames: 'TableNames',
    };
  }

  static types(): { [key: string]: any } {
    return {
      affectRows: 'number',
      checkSQL: 'string',
      dbId: 'number',
      SQLReviewQueryKey: 'string',
      sqlReviewStatus: 'string',
      sqlType: 'string',
      tableNames: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDataCorrectPreCheckSQLResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * UnknownError
   */
  errorMessage?: string;
  /**
   * @remarks
   * The list of SQL statements in the precheck phase.
   */
  preCheckSQLList?: ListDataCorrectPreCheckSQLResponseBodyPreCheckSQLList[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 31853A2B-DC9D-5B39-8492-D2AC8BCF550E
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
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      preCheckSQLList: 'PreCheckSQLList',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
      preCheckSQLList: { 'type': 'array', 'itemType': ListDataCorrectPreCheckSQLResponseBodyPreCheckSQLList },
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.preCheckSQLList)) {
      $dara.Model.validateArray(this.preCheckSQLList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

