// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListNotifyStrategiesRequest extends $dara.Model {
  /**
   * @remarks
   * The sort order. Valid values:
   * 
   * - **asc**: Ascending order.
   * - **desc**: Descending order.
   * 
   * @example
   * asc
   */
  direction?: string;
  /**
   * @remarks
   * Specifies whether the policy is enabled.
   * 
   * @example
   * false
   */
  enable?: boolean;
  /**
   * @remarks
   * The maximum number of results per page.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * VGhpcy1pcy1hLXNhbXBsZQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The UUID of the notification policy.
   * 
   * @example
   * 12312-31-23-123-1-23123
   */
  notifyStrategyId?: string;
  /**
   * @remarks
   * The list of notification policy IDs. The example shows only a single policy ID in string format. The current list processing logic does not use this field for filtering. To filter by ID, use notifyStrategyId.
   * 
   * @example
   * 12312-31-23-123-1-23123
   */
  notifyStrategyIds?: string;
  /**
   * @remarks
   * The policy name.
   * 
   * @example
   * Test policy
   */
  notifyStrategyName?: string;
  /**
   * @remarks
   * The field by which to sort the results. Valid values:
   * - createTime
   * - updateTime
   * - enable
   * 
   * @example
   * enable
   */
  orderBy?: string;
  /**
   * @remarks
   * The workspace name.
   * 
   * @example
   * workspace-test
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      direction: 'direction',
      enable: 'enable',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      notifyStrategyId: 'notifyStrategyId',
      notifyStrategyIds: 'notifyStrategyIds',
      notifyStrategyName: 'notifyStrategyName',
      orderBy: 'orderBy',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      direction: 'string',
      enable: 'boolean',
      maxResults: 'number',
      nextToken: 'string',
      notifyStrategyId: 'string',
      notifyStrategyIds: 'string',
      notifyStrategyName: 'string',
      orderBy: 'string',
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

