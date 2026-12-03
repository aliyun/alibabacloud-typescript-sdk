// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUserRatePlanInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to filter plan instances that have remaining site quotas. Valid values:
   * 
   * - **true**: Filters plan instances that have remaining site quotas.
   * - **false**: Queries all plan instances under the user.
   * 
   * @example
   * true
   */
  checkRemainingSiteQuota?: string;
  /**
   * @remarks
   * Instance ID of the plan instance. You can obtain instance ID by calling the [ListSites](https://help.aliyun.com/document_detail/2850189.html) operation.
   * 
   * @example
   * sp-xcdn-96wblslz****
   */
  instanceId?: string;
  /**
   * @remarks
   * Specifies whether to filter site plan instances by sharing status. Valid values:
   * 
   * - `true`: Queries only shared site plan instances.
   * - `false`: Queries only site plan instances owned by the current account.
   * - If this parameter is not specified, all site plan instances are queried.
   * 
   * @example
   * true
   */
  isShared?: boolean;
  /**
   * @remarks
   * The page number for a paged query. Default value: **1**. Valid values: **1** to **100000**.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page for a paged query. Valid values: 1 to 500.
   * 
   * @example
   * 500
   */
  pageSize?: number;
  /**
   * @remarks
   * The name of the plan in English.
   * 
   * @example
   * entranceplan
   */
  planNameEn?: string;
  /**
   * @remarks
   * The type of the plan. Valid values:
   * 
   * - normal: Fixed plan.
   * - enterprise: Enterprise plan.
   * 
   * @example
   * enterprise
   */
  planType?: string;
  /**
   * @remarks
   * The specified number of days to filter plan instances by their remaining validity period. Only positive integers are supported. Unit: days.
   * 
   * @example
   * 30
   */
  remainingExpireDays?: number;
  /**
   * @remarks
   * The UID of the owner of the site plan. By default, this parameter is not required. It is required only when a site plan is shared across accounts.
   * 
   * @example
   * 122********801267
   */
  resourceOwner?: number;
  /**
   * @remarks
   * The field by which to sort the results. By default, the results are sorted by creation time. Valid values:
   * 
   * - **CreateTime**: Creation time.
   * - **ExpireTime**: Expiration time.
   * 
   * @example
   * CreateTime
   */
  sortBy?: string;
  /**
   * @remarks
   * The sort order. By default, the results are sorted in descending order. Valid values:
   * 
   * - **asc**: Ascending order.
   * - **desc**: Descending order.
   * 
   * @example
   * asc
   */
  sortOrder?: string;
  /**
   * @remarks
   * The instance status. Valid values:
   * - **online**: The instance is in normal service.
   * - **offline**: The instance is expired but not overdue and is inactive.
   * - **disable**: The instance is released.
   * - **overdue**: The instance has an overdue payment.
   * 
   * @example
   * online
   * 
   * **if can be null:**
   * false
   */
  status?: string;
  /**
   * @remarks
   * The subscription type of the plan. Valid values:
   * 
   * - entranceplan: Free Edition (Chinese mainland)
   * - entranceplan_intl: Free Edition (International)
   * - basicplan: Basic Edition
   * - standardplan: Standard Edition
   * - advancedplan: Advanced Edition
   * - enterpriseplan: Enterprise Edition
   * 
   * @example
   * basicplan
   */
  subscribeType?: string;
  static names(): { [key: string]: string } {
    return {
      checkRemainingSiteQuota: 'CheckRemainingSiteQuota',
      instanceId: 'InstanceId',
      isShared: 'IsShared',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      planNameEn: 'PlanNameEn',
      planType: 'PlanType',
      remainingExpireDays: 'RemainingExpireDays',
      resourceOwner: 'ResourceOwner',
      sortBy: 'SortBy',
      sortOrder: 'SortOrder',
      status: 'Status',
      subscribeType: 'SubscribeType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkRemainingSiteQuota: 'string',
      instanceId: 'string',
      isShared: 'boolean',
      pageNumber: 'number',
      pageSize: 'number',
      planNameEn: 'string',
      planType: 'string',
      remainingExpireDays: 'number',
      resourceOwner: 'number',
      sortBy: 'string',
      sortOrder: 'string',
      status: 'string',
      subscribeType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

