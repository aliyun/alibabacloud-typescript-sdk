// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListWorkflowInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * The business date. Typically, this is 00:00:00 of the day before the scheduled time of the periodic instance, in the format of a millisecond-level timestamp, such as 1743350400000.
   * 
   * This parameter is required.
   * 
   * @example
   * 1710239005403
   */
  bizDate?: number;
  /**
   * @remarks
   * The project environment. Valid values:
   * - Prod: Production.
   * - Dev: Development.
   * 
   * @example
   * Prod
   */
  envType?: string;
  /**
   * @remarks
   * The filter conditions, passed as a JSON string. Multiple conditions must be met simultaneously. Use `status` to filter by instance running status, and `executionDate` to filter by instance creation date. For `executionDate`, enter a 13-digit millisecond-level UNIX timestamp string.
   * 
   * @example
   * {   
   *     "status": "Success",
   *     "executionDate": "1763481600000"
   * }
   */
  filter?: string;
  /**
   * @remarks
   * The list of workflow instance IDs. You can use this parameter to query multiple workflow instances in batches by their IDs.
   */
  ids?: number[];
  /**
   * @remarks
   * The name. Fuzzy match is supported.
   * 
   * @example
   * WorkflowInstance1
   */
  name?: string;
  /**
   * @remarks
   * The account ID of the owner.
   * 
   * @example
   * 1000
   */
  owner?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the DataWorks workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * 100
   */
  projectId?: number;
  /**
   * @remarks
   * The list of sort fields. Fields such as scheduled time and start time are supported. The format is "SortField+SortOrder(Desc/Asc)". Asc can be omitted. Valid values for sort fields:
   * - TriggerTime (Desc/Asc)
   * - StartedTime (Desc/Asc)
   * - FinishedTime (Desc/Asc)
   * - CreateTime (Desc/Asc)
   * - Id (Desc/Asc)
   * 
   * Default value: Id Desc.
   * 
   * @example
   * Id Desc
   */
  sortBy?: string;
  /**
   * @remarks
   * The list of tags. If an instance matches any of the specified tags, it is returned in the result.
   */
  tags?: string[];
  /**
   * @remarks
   * The type of the workflow instance. Valid values:
   * - Normal: Periodic scheduling.
   * - Manual: Manual task.
   * - SmokeTest: Test.
   * - SupplementData: Data backfill.
   * - ManualWorkflow: Manual workflow.
   * - TriggerWorkflow: Triggered workflow.
   * 
   * @example
   * Normal
   */
  type?: string;
  /**
   * @remarks
   * The unified workflow instance ID. This field has the same value for all workflow instances within a specific business date under a single trigger.
   * 
   * @example
   * 1234
   */
  unifiedWorkflowInstanceId?: number;
  /**
   * @remarks
   * The ID of the associated workflow.
   * 
   * @example
   * 1234
   */
  workflowId?: number;
  static names(): { [key: string]: string } {
    return {
      bizDate: 'BizDate',
      envType: 'EnvType',
      filter: 'Filter',
      ids: 'Ids',
      name: 'Name',
      owner: 'Owner',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      projectId: 'ProjectId',
      sortBy: 'SortBy',
      tags: 'Tags',
      type: 'Type',
      unifiedWorkflowInstanceId: 'UnifiedWorkflowInstanceId',
      workflowId: 'WorkflowId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizDate: 'number',
      envType: 'string',
      filter: 'string',
      ids: { 'type': 'array', 'itemType': 'number' },
      name: 'string',
      owner: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      projectId: 'number',
      sortBy: 'string',
      tags: { 'type': 'array', 'itemType': 'string' },
      type: 'string',
      unifiedWorkflowInstanceId: 'number',
      workflowId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.ids)) {
      $dara.Model.validateArray(this.ids);
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

