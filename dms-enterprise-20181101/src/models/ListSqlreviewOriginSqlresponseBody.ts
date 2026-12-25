// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSQLReviewOriginSQLResponseBodyOriginSQLList extends $dara.Model {
  /**
   * @remarks
   * The check result. Valid values:
   * - **new**: waiting for analysis
   * - **unknown**: parsing exception
   * - **check_not_pass**: check failed
   * - **check_pass**: check passed
   * - **force_pass**: manually approved
   * - **force_not_pass**: manually rejected
   * 
   * @example
   * check_pass
   */
  checkStatus?: string;
  /**
   * @remarks
   * The time when the SQL statement was checked.
   * 
   * @example
   * 2021-06-09 21:07:00
   */
  checkedTime?: string;
  /**
   * @remarks
   * The ID of the file.
   * 
   * @example
   * 858***
   */
  fileId?: number;
  /**
   * @remarks
   * The name of the file.
   * 
   * @example
   * test.sql
   */
  fileName?: string;
  /**
   * @remarks
   * The statistics on SQL review optimization suggestions (JSON character string). Valid values:
   * - **MUST_IMPROVE**: must be improved
   * - **POTENTIAL_ISSUE**: potential issue
   * - **SUGGEST_IMPROVE**: suggested improvement
   * - **USEDMSTOOLKIT**: use lock-free structure change
   * - **USEDMSDML_UNLOCK**: use lock-free data change
   * - **TABLEINDEXSUGGEST**: index recommendation
   * 
   * @example
   * {\"SUGGEST_IMPROVE\":2,\"POTENTIAL_ISSUE\":1}
   */
  reviewSummary?: string;
  /**
   * @remarks
   * The SQL content in the file.
   * 
   * @example
   * CREATE TABLE `test_sql_review_table` (
   *   `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
   *   `gmt_create` datetime NOT NULL,
   *   `name` varchar(256) DEFAULT NULL
   * ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
   */
  SQLContent?: string;
  /**
   * @remarks
   * The ID of the SQL statement.
   * 
   * @example
   * 1111
   */
  SQLId?: number;
  /**
   * @remarks
   * The name of the SQL statement.
   * 
   * @example
   * getByPk
   */
  SQLName?: string;
  /**
   * @remarks
   * The key used to query the information about SQL review optimization suggestions. You can call the [GetSQLReviewOptimizeDetail](https://help.aliyun.com/document_detail/465919.html) operation based on this key to obtain the details.
   * 
   * @example
   * 6e9a4bc6867a4174a96b23c8b48b****
   */
  SQLReviewQueryKey?: string;
  /**
   * @remarks
   * The value obtained by applying the MD5 hash algorithm to the SQL content.
   * 
   * @example
   * c7992dc1b681c6733894aded7834f423
   */
  sqlHash?: string;
  /**
   * @remarks
   * The description of the check result.
   * 
   * @example
   * Check passed
   */
  statusDesc?: string;
  static names(): { [key: string]: string } {
    return {
      checkStatus: 'CheckStatus',
      checkedTime: 'CheckedTime',
      fileId: 'FileId',
      fileName: 'FileName',
      reviewSummary: 'ReviewSummary',
      SQLContent: 'SQLContent',
      SQLId: 'SQLId',
      SQLName: 'SQLName',
      SQLReviewQueryKey: 'SQLReviewQueryKey',
      sqlHash: 'SqlHash',
      statusDesc: 'StatusDesc',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkStatus: 'string',
      checkedTime: 'string',
      fileId: 'number',
      fileName: 'string',
      reviewSummary: 'string',
      SQLContent: 'string',
      SQLId: 'number',
      SQLName: 'string',
      SQLReviewQueryKey: 'string',
      sqlHash: 'string',
      statusDesc: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSQLReviewOriginSQLResponseBody extends $dara.Model {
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
   * The error message returned if the API call fails.
   * 
   * @example
   * UnknownError
   */
  errorMessage?: string;
  /**
   * @remarks
   * The list of parsed SQL statements.
   */
  originSQLList?: ListSQLReviewOriginSQLResponseBodyOriginSQLList[];
  /**
   * @remarks
   * The request ID, which is used to locate logs and troubleshoot issues.
   * 
   * @example
   * 0A00863F-6366-5583-9B96-891DC8D8F88A
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * 
   * - true: The request is successful.
   * - false: The request fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * The number of SQL statements contained in the file.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      originSQLList: 'OriginSQLList',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'string',
      errorMessage: 'string',
      originSQLList: { 'type': 'array', 'itemType': ListSQLReviewOriginSQLResponseBodyOriginSQLList },
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.originSQLList)) {
      $dara.Model.validateArray(this.originSQLList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

