// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgenticSqlExecutionHistoriesResponseBodyDataProtectedObjectsColumns extends $dara.Model {
  /**
   * @remarks
   * The ID of the masking algorithm that took effect at that time. A value of sys_none indicates that plaintext was returned.
   * 
   * @example
   * sys_none
   */
  appliedMaskAlgoId?: string;
  /**
   * @remarks
   * The name of the masking algorithm that took effect at that time.
   * 
   * @example
   * Plaintext
   */
  appliedMaskAlgoName?: string;
  /**
   * @remarks
   * The parameters of the masking algorithm that took effect at that time. The algorithm name and parameters reflect the values at the time of execution. Subsequent changes to the dictionary do not affect the historical display.
   * 
   * @example
   * {"maskStr":"******"}
   */
  appliedMaskFuncParams?: { [key: string]: any };
  /**
   * @remarks
   * The masking timing that took effect at that time. Valid values:
   * - PRE_QUERY: The source did not return plaintext.
   * - POST_QUERY: Masking was applied after the data was loaded into memory.
   * - PLAINTEXT: Plaintext was returned.
   * 
   * @example
   * PLAINTEXT
   */
  appliedMode?: string;
  /**
   * @remarks
   * The reason why the current masking algorithm took effect, such as UNAUTHORIZED_BASELINE or READ_GRANT_OVERRIDE. An empty value indicates that read permissions were not evaluated during the current execution, which does not mean that the principal has no permissions.
   * 
   * @example
   * READ_GRANT_OVERRIDE
   */
  appliedReason?: string;
  /**
   * @remarks
   * The catalog UUID to which the sensitive column belongs.
   * 
   * @example
   * mc-HZ-OfjcNc2z***
   */
  catalogUuid?: string;
  /**
   * @remarks
   * The name of the sensitive column.
   * 
   * @example
   * phone
   */
  columnName?: string;
  /**
   * @remarks
   * The database UUID to which the sensitive column belongs.
   * 
   * @example
   * md-HZ-fp9K7r***
   */
  databaseUuid?: string;
  /**
   * @remarks
   * Indicates whether the current principal has write permissions on the protected column. A value of true or false indicates that the permission was evaluated during the current execution. An empty value indicates that the permission was not evaluated, such as in SELECT statements where write permissions are not checked.
   */
  hasWritePermission?: boolean;
  /**
   * @remarks
   * The name of the table to which the sensitive column belongs.
   * 
   * @example
   * users
   */
  tableName?: string;
  /**
   * @remarks
   * The ID of the default masking algorithm applied when column read authorization is not granted. The configuration at that time is retained even if the authorization is overridden to plaintext.
   * 
   * @example
   * sys_full_mask
   */
  unauthorizedMaskAlgoId?: string;
  /**
   * @remarks
   * The name of the default masking algorithm applied when column read authorization is not granted.
   * 
   * @example
   * Full masking
   */
  unauthorizedMaskAlgoName?: string;
  static names(): { [key: string]: string } {
    return {
      appliedMaskAlgoId: 'AppliedMaskAlgoId',
      appliedMaskAlgoName: 'AppliedMaskAlgoName',
      appliedMaskFuncParams: 'AppliedMaskFuncParams',
      appliedMode: 'AppliedMode',
      appliedReason: 'AppliedReason',
      catalogUuid: 'CatalogUuid',
      columnName: 'ColumnName',
      databaseUuid: 'DatabaseUuid',
      hasWritePermission: 'HasWritePermission',
      tableName: 'TableName',
      unauthorizedMaskAlgoId: 'UnauthorizedMaskAlgoId',
      unauthorizedMaskAlgoName: 'UnauthorizedMaskAlgoName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appliedMaskAlgoId: 'string',
      appliedMaskAlgoName: 'string',
      appliedMaskFuncParams: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      appliedMode: 'string',
      appliedReason: 'string',
      catalogUuid: 'string',
      columnName: 'string',
      databaseUuid: 'string',
      hasWritePermission: 'boolean',
      tableName: 'string',
      unauthorizedMaskAlgoId: 'string',
      unauthorizedMaskAlgoName: 'string',
    };
  }

  validate() {
    if(this.appliedMaskFuncParams) {
      $dara.Model.validateMap(this.appliedMaskFuncParams);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAgenticSqlExecutionHistoriesResponseBodyDataProtectedObjectsRows extends $dara.Model {
  /**
   * @remarks
   * The catalog UUID to which the protected row belongs.
   * 
   * @example
   * mc-HZ-OfjcNc2z***
   */
  catalogUuid?: string;
  /**
   * @remarks
   * The name of the database to which the protected row belongs.
   * 
   * @example
   * user_db
   */
  database?: string;
  /**
   * @remarks
   * The database UUID to which the protected row belongs.
   * 
   * @example
   * md-HZ-fp9K7r***
   */
  databaseUuid?: string;
  /**
   * @remarks
   * Indicates whether the filter condition of this rule was injected during the current execution. A value of false indicates that the row was under control but the visitor was fully granted access.
   */
  filterApplied?: boolean;
  /**
   * @remarks
   * The filter predicate injected by this rule at that time. This field is empty when access is fully granted, denied, or obligations are not executed. It does not include standard row-level authorization predicates and does not use the final predicate after table-level merging.
   * 
   * @example
   * name <> \"demo\"
   */
  injectedPredicate?: string;
  /**
   * @remarks
   * The rule matching type, such as CONDITION or DIMENSION.
   * 
   * @example
   * CONDITION
   */
  matchType?: string;
  /**
   * @remarks
   * The row permission evaluation result of the current execution. For CONDITION, the value is FULL or NONE. For DIMENSION, the value is FULL, PARTIAL, or NONE. An empty value indicates that the permission was not evaluated.
   * 
   * @example
   * NONE
   */
  permissionStatus?: string;
  /**
   * @remarks
   * The ID of the protected row rule.
   * 
   * @example
   * rule-1
   */
  rowRuleId?: string;
  /**
   * @remarks
   * The name of the protected row rule.
   * 
   * @example
   * name-scope
   */
  ruleName?: string;
  /**
   * @remarks
   * The name of the table to which the protected row belongs.
   * 
   * @example
   * users
   */
  tableName?: string;
  /**
   * @remarks
   * The original rule configuration at the time of authentication. For CONDITION, it is the protection condition. For DIMENSION, it is an array of dimension columns. This is independent of whether the filter was injected. Standard row-level authorization does not have this configuration.
   * 
   * @example
   * name <> \"demo\"
   */
  unAuthorizedPredicate?: string;
  static names(): { [key: string]: string } {
    return {
      catalogUuid: 'CatalogUuid',
      database: 'Database',
      databaseUuid: 'DatabaseUuid',
      filterApplied: 'FilterApplied',
      injectedPredicate: 'InjectedPredicate',
      matchType: 'MatchType',
      permissionStatus: 'PermissionStatus',
      rowRuleId: 'RowRuleId',
      ruleName: 'RuleName',
      tableName: 'TableName',
      unAuthorizedPredicate: 'UnAuthorizedPredicate',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalogUuid: 'string',
      database: 'string',
      databaseUuid: 'string',
      filterApplied: 'boolean',
      injectedPredicate: 'string',
      matchType: 'string',
      permissionStatus: 'string',
      rowRuleId: 'string',
      ruleName: 'string',
      tableName: 'string',
      unAuthorizedPredicate: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAgenticSqlExecutionHistoriesResponseBodyDataProtectedObjects extends $dara.Model {
  /**
   * @remarks
   * The snapshot of sensitive columns referenced by the current SQL statement. If AppliedMaskAlgoId is sys_none, it indicates that the statement involved sensitive data but was returned in plaintext based on the authorization at that time.
   */
  columns?: ListAgenticSqlExecutionHistoriesResponseBodyDataProtectedObjectsColumns[];
  /**
   * @remarks
   * The snapshot of protected rows hit by the current SQL statement. This list includes only protected rows with rule IDs. Standard row-level authorization is not included in this list.
   */
  rows?: ListAgenticSqlExecutionHistoriesResponseBodyDataProtectedObjectsRows[];
  static names(): { [key: string]: string } {
    return {
      columns: 'Columns',
      rows: 'Rows',
    };
  }

  static types(): { [key: string]: any } {
    return {
      columns: { 'type': 'array', 'itemType': ListAgenticSqlExecutionHistoriesResponseBodyDataProtectedObjectsColumns },
      rows: { 'type': 'array', 'itemType': ListAgenticSqlExecutionHistoriesResponseBodyDataProtectedObjectsRows },
    };
  }

  validate() {
    if(Array.isArray(this.columns)) {
      $dara.Model.validateArray(this.columns);
    }
    if(Array.isArray(this.rows)) {
      $dara.Model.validateArray(this.rows);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAgenticSqlExecutionHistoriesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the executor. User IDs start with usr_, and agent IDs start with agt_.
   * 
   * @example
   * usr_10001
   */
  actorId?: string;
  /**
   * @remarks
   * The name of the executor.
   * 
   * @example
   * demo-user
   */
  actorName?: string;
  /**
   * @remarks
   * The type of the executor. Valid values:
   * - HUMAN: User.
   * - AGENT: Agent.
   * 
   * @example
   * HUMAN
   */
  actorType?: string;
  /**
   * @remarks
   * The number of affected rows.
   * 
   * @example
   * 0
   */
  affectedRows?: number;
  /**
   * @remarks
   * The ID of the user to which the agent belongs. The ID starts with usr_.
   * 
   * @example
   * usr_10001
   */
  agentOwnerId?: string;
  /**
   * @remarks
   * The API ID of the data service.
   * 
   * @example
   * api-hzkp1dtxxxxxx
   */
  apiId?: string;
  /**
   * @remarks
   * The name of the data service API.
   * 
   * @example
   * user_test_api
   */
  apiName?: string;
  /**
   * @remarks
   * The catalog UUID to which the current execution belongs.
   * 
   * @example
   * mc-HZ-OfjcNc2z***
   */
  catalogUuid?: string;
  /**
   * @remarks
   * The IP address of the client that initiated the execution, excluding the port number. This field is empty in workflow scenarios or when the IP address is not recorded.
   * 
   * @example
   * 203.0.113.10
   */
  clientIp?: string;
  /**
   * @remarks
   * The execution duration of the SQL statement.
   * 
   * @example
   * 12
   */
  cost?: number;
  /**
   * @remarks
   * The search name of the database.
   * 
   * @example
   * demo_db
   */
  databaseSearchName?: string;
  /**
   * @remarks
   * The database UUID to which the current execution belongs.
   * 
   * @example
   * md-HZ-fp9K7r***
   */
  databaseUuid?: string;
  /**
   * @remarks
   * The error message returned when the execution fails.
   * 
   * @example
   * syntax error
   */
  error?: string;
  /**
   * @remarks
   * The actually executed SQL statement.
   * 
   * @example
   * SELECT 1
   */
  executedSql?: string;
  /**
   * @remarks
   * The execution status. Valid values:
   * - SUCCESS: The execution succeeded.
   * - FAILED: The execution failed.
   * - BLOCKED: The execution was blocked or not actually executed.
   * 
   * @example
   * SUCCESS
   */
  executionStatus?: string;
  /**
   * @remarks
   * The network type of the client for the current execution. Valid values: public, private, and internal. This field is empty when the network type is not recorded or cannot be identified. It is not inferred from the client IP address.
   * 
   * @example
   * public
   */
  networkType?: string;
  /**
   * @remarks
   * The original SQL statement.
   * 
   * @example
   * SELECT 1
   */
  originalSql?: string;
  /**
   * @remarks
   * Indicates whether the current SQL statement involves protected objects. Valid values:
   * - true: The statement involves sensitive data.
   * - false: The statement explicitly does not involve sensitive data.
   * An empty value indicates that no authentication snapshot was available at the time or this field was not recorded in the history. Do not treat an empty value as not involving sensitive data. Standard row-level authorization is not considered as involving sensitive data.
   */
  protectedObjectInvolved?: boolean;
  /**
   * @remarks
   * The snapshot of protected objects at the time of the current execution, including sensitive columns and protected rows. This field is empty when the audit has no disposition list. If a list exists but there are no protected objects, the Columns and Rows fields are empty arrays.
   */
  protectedObjects?: ListAgenticSqlExecutionHistoriesResponseBodyDataProtectedObjects;
  /**
   * @remarks
   * The query ID of the current execution.
   * 
   * @example
   * trace-10001
   */
  queryId?: string;
  /**
   * @remarks
   * The number of returned rows.
   * 
   * @example
   * 1
   */
  returnedRows?: number;
  /**
   * @remarks
   * The execution scenario. Valid values:
   * - AGENT_QUERY: The agent directly executes the SQL statement.
   * - WORKFLOW_QUERY: The SQL statement is asynchronously executed through a workflow.
   * 
   * @example
   * AGENT_QUERY
   */
  scenario?: string;
  /**
   * @remarks
   * The SQL type.
   * 
   * @example
   * SELECT
   */
  sqlType?: string;
  /**
   * @remarks
   * The execution start time. Format: yyyy-MM-dd HH:mm:ss.
   * 
   * @example
   * 2026-01-01 00:00:00
   */
  startTime?: string;
  /**
   * @remarks
   * The workflow ID. This field may be empty in non-workflow scenarios.
   * 
   * @example
   * wf-10001
   */
  workflowId?: string;
  static names(): { [key: string]: string } {
    return {
      actorId: 'ActorId',
      actorName: 'ActorName',
      actorType: 'ActorType',
      affectedRows: 'AffectedRows',
      agentOwnerId: 'AgentOwnerId',
      apiId: 'ApiId',
      apiName: 'ApiName',
      catalogUuid: 'CatalogUuid',
      clientIp: 'ClientIp',
      cost: 'Cost',
      databaseSearchName: 'DatabaseSearchName',
      databaseUuid: 'DatabaseUuid',
      error: 'Error',
      executedSql: 'ExecutedSql',
      executionStatus: 'ExecutionStatus',
      networkType: 'NetworkType',
      originalSql: 'OriginalSql',
      protectedObjectInvolved: 'ProtectedObjectInvolved',
      protectedObjects: 'ProtectedObjects',
      queryId: 'QueryId',
      returnedRows: 'ReturnedRows',
      scenario: 'Scenario',
      sqlType: 'SqlType',
      startTime: 'StartTime',
      workflowId: 'WorkflowId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actorId: 'string',
      actorName: 'string',
      actorType: 'string',
      affectedRows: 'number',
      agentOwnerId: 'string',
      apiId: 'string',
      apiName: 'string',
      catalogUuid: 'string',
      clientIp: 'string',
      cost: 'number',
      databaseSearchName: 'string',
      databaseUuid: 'string',
      error: 'string',
      executedSql: 'string',
      executionStatus: 'string',
      networkType: 'string',
      originalSql: 'string',
      protectedObjectInvolved: 'boolean',
      protectedObjects: ListAgenticSqlExecutionHistoriesResponseBodyDataProtectedObjects,
      queryId: 'string',
      returnedRows: 'number',
      scenario: 'string',
      sqlType: 'string',
      startTime: 'string',
      workflowId: 'string',
    };
  }

  validate() {
    if(this.protectedObjects && typeof (this.protectedObjects as any).validate === 'function') {
      (this.protectedObjects as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAgenticSqlExecutionHistoriesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of SQL execution history.
   */
  data?: ListAgenticSqlExecutionHistoriesResponseBodyData[];
  /**
   * @remarks
   * The error code. This field is empty when the request is successful.
   * 
   * @example
   * INVALID_PARAMETER
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the call fails.
   * 
   * @example
   * Invalid endTime format, expected yyyy-MM-dd HH:mm:ss
   */
  errorMessage?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 34E01EDD-6A16-4CF0-9541-C644D1BE01AA
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful. Valid values:
   * - true: The request is successful.
   * - false: The request fails.
   */
  success?: boolean;
  /**
   * @remarks
   * The total number of entries that meet the conditions.
   * 
   * @example
   * 1
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      requestId: 'RequestId',
      success: 'Success',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListAgenticSqlExecutionHistoriesResponseBodyData },
      errorCode: 'string',
      errorMessage: 'string',
      requestId: 'string',
      success: 'boolean',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

