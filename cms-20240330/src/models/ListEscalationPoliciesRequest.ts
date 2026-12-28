// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEscalationPoliciesRequest extends $dara.Model {
  /**
   * @remarks
   * The sort order. Valid values: asc for ascending order and desc for descending order. If this parameter is not specified, the results are sorted in descending order.
   * 
   * @example
   * desc
   */
  direction?: string;
  /**
   * @remarks
   * Filters the results by the enabling status of the policy. A value of true indicates that the policy is enabled, and a value of false indicates that the policy is disabled. If this parameter is not specified, the policies are not filtered by enabling status.
   */
  enable?: boolean;
  /**
   * @remarks
   * The maximum number of policies to return per request. Default value: 20. If you specify a non-positive number, the value 20 is used. If you specify a number greater than 100, the value 100 is used.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * Filters the alert escalation policies by name using fuzzy match.
   * 
   * @example
   * Production alert
   */
  name?: string;
  /**
   * @remarks
   * The pagination token. You can leave this parameter empty for the first query. To query the next page, pass the nextToken value returned in the previous response.
   * 
   * @example
   * ZXhhbXBsZS1jdXJzb3ItMQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The field by which to sort the results. Valid values: createTime for creation time, updateTime for update time, and enable for enabling status. If this parameter is not specified, the results are sorted by creation time.
   * 
   * @example
   * updateTime
   */
  orderBy?: string;
  /**
   * @remarks
   * The ID of the alert escalation policy. Filters the alert escalation policies by ID using exact match.
   * 
   * @example
   * 8592ef6129ce4fd7acb03584b51c726e
   */
  uuid?: string;
  /**
   * @remarks
   * The name of the workspace to query.
   * 
   * @example
   * my-workspace
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      direction: 'direction',
      enable: 'enable',
      maxResults: 'maxResults',
      name: 'name',
      nextToken: 'nextToken',
      orderBy: 'orderBy',
      uuid: 'uuid',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      direction: 'string',
      enable: 'boolean',
      maxResults: 'number',
      name: 'string',
      nextToken: 'string',
      orderBy: 'string',
      uuid: 'string',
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

