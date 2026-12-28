// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListRcaTasksRequest extends $dara.Model {
  /**
   * @remarks
   * alertRuleId
   * 
   * @example
   * 12345
   */
  alertRuleId?: string;
  /**
   * @remarks
   * incidentUuid
   * 
   * @example
   * incident-xxx
   */
  incidentUuid?: string;
  /**
   * @remarks
   * The maximum number of nodes to return per page when paging is used in a paged query. Default value: 20.
   * 
   * @example
   * 2
   */
  maxResults?: number;
  /**
   * @remarks
   * The paging cursor used for a paged query by event or alert. You can omit this parameter for the first query. To query the next page, pass the nextToken value from the previous response.
   * 
   * @example
   * cmNhLXBhZ2UtMi1zYW1wbGU=
   */
  nextToken?: string;
  /**
   * @remarks
   * taskId
   * 
   * @example
   * task-xxx
   */
  taskId?: string;
  /**
   * @remarks
   * transId
   * 
   * @example
   * trans-xxx
   */
  transId?: string;
  /**
   * @remarks
   * The name of the workspace to which the tasks to query belong.
   * 
   * This parameter is required.
   * 
   * @example
   * test-workspace
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      alertRuleId: 'alertRuleId',
      incidentUuid: 'incidentUuid',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      taskId: 'taskId',
      transId: 'transId',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertRuleId: 'string',
      incidentUuid: 'string',
      maxResults: 'number',
      nextToken: 'string',
      taskId: 'string',
      transId: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

