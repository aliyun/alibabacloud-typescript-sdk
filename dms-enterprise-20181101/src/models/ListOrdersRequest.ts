// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListOrdersRequest extends $dara.Model {
  /**
   * @remarks
   * The end time.
   * 
   * @example
   * 2022-04-09 11:00:00
   */
  endTime?: string;
  /**
   * @remarks
   * The search type. If you do not specify this parameter, the system queries the tickets that you initiated (AS_COMMITTER) by default. Valid values:
   * - **AS_ADMIN**: The ticket dashboard. This value requires the administrator role.
   * - **AS_COMMITTER**: the tickets that you initiated
   * - **AS_HANDLER**: the tickets pending your processing
   * - **AS_OWNER**: the tickets that you have processed
   * - **AS_Related**: the tickets related to you
   * > - Set this parameter to AS_ADMIN.
   * 
   * @example
   * AS_COMMITTER
   */
  orderResultType?: string;
  /**
   * @remarks
   * The ticket status. Valid values:
   * - **ALL**: all statuses
   * - **FINISHED**: finished
   * - **RUNNING**: running
   * 
   * @example
   * ALL
   */
  orderStatus?: string;
  /**
   * @remarks
   * The starting page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries per page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ticket type. For valid values, see [PluginType parameter description](https://help.aliyun.com/document_detail/429109.html).
   * 
   * @example
   * DC_COMMON
   */
  pluginType?: string;
  /**
   * @remarks
   * The search content.
   * 
   * @example
   * test
   */
  searchContent?: string;
  /**
   * @remarks
   * The time search condition. Valid values:
   * - **CREATE_TIME**: the creation time
   * - **MODIFY_TIME**: the modification time
   * 
   * @example
   * CREATE_TIME
   */
  searchDateType?: string;
  /**
   * @remarks
   * The start time.
   * 
   * @example
   * 2022-04-08 11:00:00
   */
  startTime?: string;
  /**
   * @remarks
   * The tenant ID. You can call the [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) or [ListUserTenants](https://help.aliyun.com/document_detail/198074.html) operation to obtain the value of this parameter.
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      orderResultType: 'OrderResultType',
      orderStatus: 'OrderStatus',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      pluginType: 'PluginType',
      searchContent: 'SearchContent',
      searchDateType: 'SearchDateType',
      startTime: 'StartTime',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'string',
      orderResultType: 'string',
      orderStatus: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      pluginType: 'string',
      searchContent: 'string',
      searchDateType: 'string',
      startTime: 'string',
      tid: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

