// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgenticGlobalSqlExecutionHistoriesResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ID of the actor. User IDs start with usr_, and agent IDs start with agt_.
   * 
   * @example
   * usr_10001
   */
  actorId?: string;
  /**
   * @remarks
   * The name of the actor.
   * 
   * @example
   * demo-user
   */
  actorName?: string;
  /**
   * @remarks
   * The type of the actor. HUMAN indicates a user, and AGENT indicates an agent.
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
   * The ID of the user to which the agent belongs, starting with usr_.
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
   * The IP address of the client that initiates the execution, excluding the port. This field is empty in workflow scenarios or when not recorded.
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
   * The error message when the execution fails.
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
   * The execution status. SUCCESS indicates success, FAILED indicates failure, and BLOCKED indicates that the execution was blocked or not actually executed.
   * 
   * @example
   * SUCCESS
   */
  executionStatus?: string;
  /**
   * @remarks
   * The client network type of the current execution. Valid values: public, private, and internal. This field is empty when not recorded or unidentifiable, and is not inferred from the client IP address.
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
   * The execution scenario. AGENT_QUERY indicates that the agent directly executes the SQL statement, and WORKFLOW_QUERY indicates that the SQL statement is asynchronously executed through a workflow.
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
   * The execution start time, in the yyyy-MM-dd HH:mm:ss format.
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
      queryId: 'string',
      returnedRows: 'number',
      scenario: 'string',
      sqlType: 'string',
      startTime: 'string',
      workflowId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListAgenticGlobalSqlExecutionHistoriesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of SQL execution history.
   */
  data?: ListAgenticGlobalSqlExecutionHistoriesResponseBodyData[];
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
   * Indicates whether the request is successful. true indicates success, and false indicates failure.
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
      data: { 'type': 'array', 'itemType': ListAgenticGlobalSqlExecutionHistoriesResponseBodyData },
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

