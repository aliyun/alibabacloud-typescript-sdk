// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEscalationPoliciesRequest extends $dara.Model {
  /**
   * @remarks
   * The sort order. Valid values: asc (ascending order) and desc (descending order). If this parameter is omitted, the results are sorted in descending order.
   * 
   * @example
   * desc
   */
  direction?: string;
  /**
   * @remarks
   * Filters policies by enabling status. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   * If this parameter is omitted, policies are not filtered by enabling status.
   */
  enable?: boolean;
  /**
   * @remarks
   * The maximum number of entries to return per request. Default value: 20. If you specify a non-positive number, the value is treated as 20. If you specify a number greater than 100, the value is treated as 100.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * Filters alert escalation policies by name using fuzzy match.
   * 
   * @example
   * Production alert
   */
  name?: string;
  /**
   * @remarks
   * The pagination token. You can omit this parameter in the first request. To retrieve the next page, pass the nextToken value returned in the previous response.
   * 
   * @example
   * ZXhhbXBsZS1jdXJzb3ItMQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The field by which to sort the results. Valid values: createTime (creation time), updateTime (update time), and enable (enabling status). If this parameter is omitted, the results are sorted by creation time.
   * 
   * @example
   * updateTime
   */
  orderBy?: string;
  /**
   * @remarks
   * The ID of the alert escalation policy. Filters alert escalation policies by ID using exact match.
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

