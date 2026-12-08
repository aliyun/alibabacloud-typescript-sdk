// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListProtectionPolicyApplicationsRequest extends $dara.Model {
  /**
   * @remarks
   * The application status. Valid values:
   * 
   * @example
   * FAILED
   */
  applyStatus?: string;
  /**
   * @remarks
   * The maximum number of records to return in this request.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. If there is a next page, this field has a return value. If this parameter returns data, there is a next page. You can use the returned NextToken as a request parameter to retrieve the next page of data until the return value is Null, which indicates that all data has been retrieved.
   * 
   * @example
   * cae**********699
   */
  nextToken?: string;
  /**
   * @remarks
   * The resource type. Valid values:
   * 
   * @example
   * ACS::ECS::Instance
   */
  resourceType?: string;
  /**
   * @remarks
   * The type of the sub-protection policy.
   * 
   * @example
   * ECS_AUTO_SNAPSHOT_POLICY
   */
  subProtectionPolicyType?: string;
  /**
   * @remarks
   * The task ID. You can call DescribeTasks to query the task ID.
   * 
   * This parameter is required.
   * 
   * @example
   * t-0004d9ctt1ii********
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      applyStatus: 'ApplyStatus',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      resourceType: 'ResourceType',
      subProtectionPolicyType: 'SubProtectionPolicyType',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applyStatus: 'string',
      maxResults: 'number',
      nextToken: 'string',
      resourceType: 'string',
      subProtectionPolicyType: 'string',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

