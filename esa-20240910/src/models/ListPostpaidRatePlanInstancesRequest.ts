// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPostpaidRatePlanInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to check for remaining site quotas. Valid values:
   * 
   * - true: Queries instances with remaining site quotas.
   * 
   * - false: Does not filter by this condition.
   * 
   * @example
   * true
   */
  checkRemainingSiteQuota?: string;
  /**
   * @remarks
   * The instance ID, used to precisely query a single instance.
   * 
   * @example
   * sp-dps-xxxxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The page number for a paged query. The value must be greater than or equal to 1.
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
   * 12
   */
  pageSize?: number;
  /**
   * @remarks
   * The UID of the site plan owner. This parameter is not required by default and is only required when a cross-account shared site plan is used.
   * 
   * @example
   * 122********801267
   */
  resourceOwner?: number;
  /**
   * @remarks
   * Specifies the field by which to sort the results. Valid values:
   * 
   * - CreateTime: Sorts by creation time.
   * 
   * @example
   * CreateTime
   */
  sortBy?: string;
  /**
   * @remarks
   * The sort order. Valid values:
   * 
   * * asc: Ascending order.
   * 
   * * desc: Descending order.
   * 
   * @example
   * desc
   */
  sortOrder?: string;
  /**
   * @remarks
   * The instance status. Valid values:
   * 
   * * online: Normal.
   * 
   * * overdue: Overdue payment.
   * 
   * * disable: Released.
   * 
   * @example
   * online
   */
  status?: string;
  /**
   * @remarks
   * Specifies whether Bot or DDoS protection is added to the instance.
   * 
   * @example
   * bot
   */
  unrelatedType?: string;
  static names(): { [key: string]: string } {
    return {
      checkRemainingSiteQuota: 'CheckRemainingSiteQuota',
      instanceId: 'InstanceId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      resourceOwner: 'ResourceOwner',
      sortBy: 'SortBy',
      sortOrder: 'SortOrder',
      status: 'Status',
      unrelatedType: 'UnrelatedType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkRemainingSiteQuota: 'string',
      instanceId: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      resourceOwner: 'number',
      sortBy: 'string',
      sortOrder: 'string',
      status: 'string',
      unrelatedType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

