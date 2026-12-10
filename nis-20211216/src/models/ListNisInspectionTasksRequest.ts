// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListNisInspectionTasksRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the inspection task.
   * 
   * @example
   * NIS inspection
   */
  inspectionName?: string;
  /**
   * @remarks
   * The category of the inspection plan used by the inspection task. Valid values: basic and customized.
   * 
   * @example
   * basic
   */
  inspectionProject?: string;
  /**
   * @remarks
   * The ID of the inspection task.
   * 
   * @example
   * ni-8svm******hzr7fh79
   */
  inspectionTaskId?: string;
  /**
   * @remarks
   * The number of entries per page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The query token. The value is the NextToken value returned by the previous API call.
   * 
   * @example
   * hKrS+MVXkuOgztXnvdml1/R9jhHkiH8eW3CfaOYU0CEL7yiT0zae6J8v1zYNg+d1
   */
  nextToken?: string;
  /**
   * @remarks
   * The running status of the task. Valid values:
   * 
   * - Creating: The task is being created.
   * 
   * - Active: The task is enabled.
   * 
   * - Running: The task is running.
   * 
   * - Inactive: The task is disabled.
   * 
   * @example
   * Active
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      inspectionName: 'InspectionName',
      inspectionProject: 'InspectionProject',
      inspectionTaskId: 'InspectionTaskId',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      inspectionName: 'string',
      inspectionProject: 'string',
      inspectionTaskId: 'string',
      maxResults: 'number',
      nextToken: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

