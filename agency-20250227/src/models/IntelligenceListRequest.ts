// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class IntelligenceListRequest extends $dara.Model {
  /**
   * @remarks
   * The customer logon name. Exact match is supported. The system first queries the corresponding UID based on the logon name and then filters the list based on the UID.
   * 
   * @example
   * tradesecond
   */
  accountName?: string;
  /**
   * @remarks
   * The account relation type filter. Valid values: 1 (Cloud relation) and 2 (MaaS relation).
   * 
   * @example
   * 1
   */
  businessRelationType?: number;
  /**
   * @remarks
   * The customer name. Fuzzy match is supported.
   * 
   * @example
   * XXXX Co., Ltd
   */
  customerName?: string;
  /**
   * @remarks
   * The account name of the follow-up employee. Exact match is supported. Returns customers directly followed up by this employee and that the caller has permission to view.
   * 
   * @example
   * abc
   */
  employeeAccountName?: string;
  /**
   * @remarks
   * The maximum follow-up duration in business days. This parameter takes effect only for groups that are being followed up. Only groups with a follow-up duration less than or equal to this value are returned.
   * 
   * @example
   * 7
   */
  followDaysMax?: number;
  /**
   * @remarks
   * The minimum follow-up duration in business days. This parameter takes effect only for groups that are being followed up. Only groups with a follow-up duration greater than or equal to this value are returned.
   * 
   * @example
   * 1
   */
  followDaysMin?: number;
  /**
   * @remarks
   * The end time of the group creation time range. The value is inclusive. Format: yyyy-MM-dd.
   * 
   * @example
   * 2026-11-01
   */
  gmtCreateEnd?: string;
  /**
   * @remarks
   * The start time of the group creation time range. The value is inclusive. Format: yyyy-MM-dd.
   * 
   * @example
   * 2026-10-01
   */
  gmtCreateStart?: string;
  /**
   * @remarks
   * The intelligence name. Fuzzy match is supported. If any intelligence name in a group matches, the group is returned.
   * 
   * @example
   * Customers with insufficient MaaS-Qoder seats - Enterprise
   */
  intelligenceName?: string;
  /**
   * @remarks
   * The group status filter. Multiple values are supported and evaluated as a union. Valid values: 1 (Unprocessed), 2 (Following up), 3 (No intention), 4 (Interested), and 5 (Invalid).
   * 
   * @example
   * [1,2]
   */
  intelligenceStatusList?: number[];
  /**
   * @remarks
   * The sort direction. This parameter takes effect only when OrderField is set to followDays. Valid value: asc (ascending order of follow-up duration, with the shortest duration first).
   * 
   * @example
   * desc
   */
  orderDirection?: string;
  /**
   * @remarks
   * The sort field. Default value: latest (descending order of the latest intelligence time). You can also sort by follow-up duration by setting this parameter to followDays.
   * 
   * @example
   * followDays
   */
  orderField?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNo?: number;
  /**
   * @remarks
   * The number of entries per page. Default value: 20.
   * 
   * This parameter is required.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      accountName: 'AccountName',
      businessRelationType: 'BusinessRelationType',
      customerName: 'CustomerName',
      employeeAccountName: 'EmployeeAccountName',
      followDaysMax: 'FollowDaysMax',
      followDaysMin: 'FollowDaysMin',
      gmtCreateEnd: 'GmtCreateEnd',
      gmtCreateStart: 'GmtCreateStart',
      intelligenceName: 'IntelligenceName',
      intelligenceStatusList: 'IntelligenceStatusList',
      orderDirection: 'OrderDirection',
      orderField: 'OrderField',
      pageNo: 'PageNo',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountName: 'string',
      businessRelationType: 'number',
      customerName: 'string',
      employeeAccountName: 'string',
      followDaysMax: 'number',
      followDaysMin: 'number',
      gmtCreateEnd: 'string',
      gmtCreateStart: 'string',
      intelligenceName: 'string',
      intelligenceStatusList: { 'type': 'array', 'itemType': 'number' },
      orderDirection: 'string',
      orderField: 'string',
      pageNo: 'number',
      pageSize: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.intelligenceStatusList)) {
      $dara.Model.validateArray(this.intelligenceStatusList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

