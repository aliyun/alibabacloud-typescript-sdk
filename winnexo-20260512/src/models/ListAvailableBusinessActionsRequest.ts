// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAvailableBusinessActionsRequest extends $dara.Model {
  /**
   * @remarks
   * The access token of the application to call.
   * 
   * @example
   * wn_app_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   */
  appToken?: string;
  /**
   * @remarks
   * The list of digital employee references used to match business actions. Joint matching with multiple digital employees is supported.
   * 
   * @example
   * ["sales_assistant"]
   */
  employeeRefs?: string[];
  /**
   * @remarks
   * The user identifier code of the user on whose behalf the request is made.
   * 
   * @example
   * alice
   */
  opsUserCode?: string;
  /**
   * @remarks
   * The user ID of the user on whose behalf the request is made.
   * 
   * @example
   * 10001
   */
  opsUserId?: string;
  /**
   * @remarks
   * The page number for the query. Valid values: 1 to 2147483647. Default value: 1.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * The number of business actions to return per page. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The search keyword for business actions.
   * 
   * @example
   * Follow up
   */
  search?: string;
  /**
   * @remarks
   * The ID of the tenant to which the request belongs.
   * 
   * @example
   * 10000
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      appToken: 'appToken',
      employeeRefs: 'employeeRefs',
      opsUserCode: 'opsUserCode',
      opsUserId: 'opsUserId',
      page: 'page',
      pageSize: 'pageSize',
      search: 'search',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appToken: 'string',
      employeeRefs: { 'type': 'array', 'itemType': 'string' },
      opsUserCode: 'string',
      opsUserId: 'string',
      page: 'number',
      pageSize: 'number',
      search: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.employeeRefs)) {
      $dara.Model.validateArray(this.employeeRefs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

