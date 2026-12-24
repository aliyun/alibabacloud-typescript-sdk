// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListBizConditionRequestBizConditionFilterCriteria extends $dara.Model {
  /**
   * @remarks
   * An array of strings that represent business entity IDs. The IDs are those of business objects or business activities. We recommend that you specify one entity at a time, such as ["223386"].
   */
  bizEntityIdList?: string[];
  /**
   * @remarks
   * An array of strings that represent development status codes. Valid values: "0" for Draft, "1" for Submitting, "2" for Submitted, and "100" for Developing. For example, set this parameter to ["0","100"] to find working versions to be submitted.
   */
  statusList?: string[];
  static names(): { [key: string]: string } {
    return {
      bizEntityIdList: 'BizEntityIdList',
      statusList: 'StatusList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizEntityIdList: { 'type': 'array', 'itemType': 'string' },
      statusList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.bizEntityIdList)) {
      $dara.Model.validateArray(this.bizEntityIdList);
    }
    if(Array.isArray(this.statusList)) {
      $dara.Model.validateArray(this.statusList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListBizConditionRequestPaginationCriteria extends $dara.Model {
  /**
   * @remarks
   * If omitted or set to false, the total count is queried. Set this parameter to true to reduce the overhead of counting. When you turn pages, the pagination ends when the number of returned records is less than the value of PageSize.
   * 
   * @example
   * false
   */
  doNotCount?: boolean;
  /**
   * @remarks
   * The offset starts from 0. If a non-negative value is specified, this parameter takes precedence over Page. Omit this parameter when you query by page number.
   * 
   * @example
   * 0
   */
  offset?: number;
  /**
   * @remarks
   * The page number starts from 1. When you paginate by page number, specify a positive value for PageSize and omit Offset. If neither the page number nor the offset is specified, the query starts from the first record.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * The maximum number of records to read at a time. If omitted or set to a value less than or equal to 0, the default value 10 is used.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  static names(): { [key: string]: string } {
    return {
      doNotCount: 'DoNotCount',
      offset: 'Offset',
      page: 'Page',
      pageSize: 'PageSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      doNotCount: 'boolean',
      offset: 'number',
      page: 'number',
      pageSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListBizConditionRequestSearchCriteria extends $dara.Model {
  /**
   * @remarks
   * Performs a fuzzy search by English or Chinese name. If omitted, no restriction is applied to the name.
   * 
   * @example
   * c21c3ac0a
   */
  keyword?: string;
  /**
   * @remarks
   * An array of strings that represent the user IDs of owners. The system matches by owner. Specify user IDs instead of display names.
   */
  ownerIdList?: string[];
  static names(): { [key: string]: string } {
    return {
      keyword: 'Keyword',
      ownerIdList: 'OwnerIdList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyword: 'string',
      ownerIdList: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.ownerIdList)) {
      $dara.Model.validateArray(this.ownerIdList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListBizConditionRequest extends $dara.Model {
  /**
   * @remarks
   * Optional. A JSON object used to filter business conditions by business entity and development status. If omitted, no restrictions are applied to these two items.
   */
  bizConditionFilterCriteria?: ListBizConditionRequestBizConditionFilterCriteria;
  /**
   * @remarks
   * Required. The business unit to query. If ProjectId is also specified, the project must belong to this business unit.
   * 
   * This parameter is required.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * For dual-environment projects, set this parameter to DEV to query the development environment or PROD to query the production environment. For basic projects, only PROD is supported. If omitted, the default value is PROD.
   * 
   * @example
   * DEV
   */
  env?: string;
  /**
   * @remarks
   * The tenant ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 30001011
   */
  opTenantId?: number;
  /**
   * @remarks
   * The operator ID.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Optional. A JSON object. To query by page, use Page and PageSize. To query by offset, use Offset and PageSize. By default, 10 records are retrieved starting from the first record.
   */
  paginationCriteria?: ListBizConditionRequestPaginationCriteria;
  /**
   * @remarks
   * Optional. If specified, the project must belong to the business unit specified by BizUnitId and you must have view permissions on the project. If omitted, only projects in the business unit that the current user can view are queried.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  /**
   * @remarks
   * Optional. A JSON object used to provide name keywords or a range of owners. If both are specified, the system matches by name or owner.
   */
  searchCriteria?: ListBizConditionRequestSearchCriteria;
  static names(): { [key: string]: string } {
    return {
      bizConditionFilterCriteria: 'BizConditionFilterCriteria',
      bizUnitId: 'BizUnitId',
      env: 'Env',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      paginationCriteria: 'PaginationCriteria',
      projectId: 'ProjectId',
      searchCriteria: 'SearchCriteria',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizConditionFilterCriteria: ListBizConditionRequestBizConditionFilterCriteria,
      bizUnitId: 'number',
      env: 'string',
      opTenantId: 'number',
      opUserId: 'string',
      paginationCriteria: ListBizConditionRequestPaginationCriteria,
      projectId: 'number',
      searchCriteria: ListBizConditionRequestSearchCriteria,
    };
  }

  validate() {
    if(this.bizConditionFilterCriteria && typeof (this.bizConditionFilterCriteria as any).validate === 'function') {
      (this.bizConditionFilterCriteria as any).validate();
    }
    if(this.paginationCriteria && typeof (this.paginationCriteria as any).validate === 'function') {
      (this.paginationCriteria as any).validate();
    }
    if(this.searchCriteria && typeof (this.searchCriteria as any).validate === 'function') {
      (this.searchCriteria as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

