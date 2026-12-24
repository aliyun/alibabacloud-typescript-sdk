// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDerivedIndexRequestDerivedIndexFilterCriteria extends $dara.Model {
  /**
   * @remarks
   * An array of strings representing the IDs of parent atomic metrics. You can obtain the IDs from the Id field of the objects returned by ListAtomicIndex. Example: ["223528"].
   */
  atomicIndexId?: string[];
  /**
   * @remarks
   * An array of strings representing the IDs of directly associated business conditions. You can obtain the IDs from the Id field of the objects returned by ListBizCondition. This parameter does not expand the sub-conditions of combined conditions.
   */
  bizConditionId?: string[];
  /**
   * @remarks
   * An array of strings representing the user IDs of business owners. This is different from the owner specified by Creator.
   */
  bizOwnerId?: string[];
  /**
   * @remarks
   * An array of strings representing the computing methods. Valid values: "1" for automatic coding, "2" for expert coding, "3" for external table registration, and "4" for derived metric specific. This parameter is used to filter existing records.
   */
  computeType?: string[];
  /**
   * @remarks
   * An array of strings representing the user IDs of owners. The system actually matches the current owner. After the owner is changed, the owner may be different from the creator.
   */
  creator?: string[];
  /**
   * @remarks
   * An array of strings representing the IDs of statistical granularities. Example: ["223551"]. Specify the identifier of the granularity itself, not the dimension ID within the granularity.
   */
  granularityId?: string[];
  /**
   * @remarks
   * An array of strings representing the IDs of metric catalogs. Obtain the Id field from CatalogDTOS in the list result and convert it to a string.
   */
  indexCatalog?: string[];
  /**
   * @remarks
   * An array of strings representing the types of computing periods. Valid values: "1" for day, "2" for hour, and "3" for minute. For example, ["1"] indicates a daily period. Use StatPeriod to filter by statistical window.
   */
  periodType?: string[];
  /**
   * @remarks
   * An array of strings representing the IDs of statistical periods. You can obtain the IDs from the StatPeriodId field returned by ListStatPeriods. Example: ["120023"]. Do not pass values like 1d directly.
   */
  statPeriod?: string[];
  /**
   * @remarks
   * An array of strings representing the codes of development statuses. Valid values: "0" for draft, "1" for submitting, "2" for submitted, and "100" for developing. For example, ["0","100"] is used to find working versions to be submitted.
   */
  statusList?: string[];
  /**
   * @remarks
   * An array of strings representing the IDs of aggregate tables. The current implementation may misread IndexCatalog. Passing this parameter alone may cause an error, so we recommend that you omit it. To filter by the aggregate table of a business unit, you can check the UnitSummaryId field in the results page by page.
   */
  summaryIds?: string[];
  /**
   * @remarks
   * An array of strings representing the IDs of data domains. This corresponds to DataDomainId. You cannot use the business unit ID.
   */
  themeDomainId?: string[];
  static names(): { [key: string]: string } {
    return {
      atomicIndexId: 'AtomicIndexId',
      bizConditionId: 'BizConditionId',
      bizOwnerId: 'BizOwnerId',
      computeType: 'ComputeType',
      creator: 'Creator',
      granularityId: 'GranularityId',
      indexCatalog: 'IndexCatalog',
      periodType: 'PeriodType',
      statPeriod: 'StatPeriod',
      statusList: 'StatusList',
      summaryIds: 'SummaryIds',
      themeDomainId: 'ThemeDomainId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      atomicIndexId: { 'type': 'array', 'itemType': 'string' },
      bizConditionId: { 'type': 'array', 'itemType': 'string' },
      bizOwnerId: { 'type': 'array', 'itemType': 'string' },
      computeType: { 'type': 'array', 'itemType': 'string' },
      creator: { 'type': 'array', 'itemType': 'string' },
      granularityId: { 'type': 'array', 'itemType': 'string' },
      indexCatalog: { 'type': 'array', 'itemType': 'string' },
      periodType: { 'type': 'array', 'itemType': 'string' },
      statPeriod: { 'type': 'array', 'itemType': 'string' },
      statusList: { 'type': 'array', 'itemType': 'string' },
      summaryIds: { 'type': 'array', 'itemType': 'string' },
      themeDomainId: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.atomicIndexId)) {
      $dara.Model.validateArray(this.atomicIndexId);
    }
    if(Array.isArray(this.bizConditionId)) {
      $dara.Model.validateArray(this.bizConditionId);
    }
    if(Array.isArray(this.bizOwnerId)) {
      $dara.Model.validateArray(this.bizOwnerId);
    }
    if(Array.isArray(this.computeType)) {
      $dara.Model.validateArray(this.computeType);
    }
    if(Array.isArray(this.creator)) {
      $dara.Model.validateArray(this.creator);
    }
    if(Array.isArray(this.granularityId)) {
      $dara.Model.validateArray(this.granularityId);
    }
    if(Array.isArray(this.indexCatalog)) {
      $dara.Model.validateArray(this.indexCatalog);
    }
    if(Array.isArray(this.periodType)) {
      $dara.Model.validateArray(this.periodType);
    }
    if(Array.isArray(this.statPeriod)) {
      $dara.Model.validateArray(this.statPeriod);
    }
    if(Array.isArray(this.statusList)) {
      $dara.Model.validateArray(this.statusList);
    }
    if(Array.isArray(this.summaryIds)) {
      $dara.Model.validateArray(this.summaryIds);
    }
    if(Array.isArray(this.themeDomainId)) {
      $dara.Model.validateArray(this.themeDomainId);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDerivedIndexRequestPaginationCriteria extends $dara.Model {
  /**
   * @remarks
   * If omitted or set to false, the total count is queried. Set this parameter to true to reduce the counting overhead. When paging, the pagination ends when the number of returned records is less than PageSize.
   * 
   * @example
   * false
   */
  doNotCount?: boolean;
  /**
   * @remarks
   * The offset starts from 0. If a non-negative value is passed, it takes precedence over Page. Omit this parameter when querying by page number.
   * 
   * @example
   * 0
   */
  offset?: number;
  /**
   * @remarks
   * The page number starts from 1. When paging by page number, specify a positive PageSize and omit Offset. If neither the page number nor the offset is specified, the query starts from the first record.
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

export class ListDerivedIndexRequestSearchCriteria extends $dara.Model {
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
   * This field is not used for the current derived metric name search. We recommend that you omit it. To query by owner, pass DerivedIndexFilterCriteria.Creator.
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

export class ListDerivedIndexRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of the business unit to query. If ProjectId is also specified, the project must belong to this business unit.
   * 
   * This parameter is required.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * Optional. A JSON object used to filter derived metrics by parent atomic metric, business condition, statistical granularity, and other attributes. Each sub-item is an array of strings. Numeric IDs must also be enclosed in double quotation marks. We recommend that you omit SummaryIds for now.
   */
  derivedIndexFilterCriteria?: ListDerivedIndexRequestDerivedIndexFilterCriteria;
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
   * The ID of the operator.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Optional. A JSON object. To query by page, use Page and PageSize. To query by offset, use Offset and PageSize. By default, 10 records are retrieved starting from the first record.
   */
  paginationCriteria?: ListDerivedIndexRequestPaginationCriteria;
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
   * Optional. A JSON object used to perform fuzzy search on names by using the Keyword field. To filter by owner, use DerivedIndexFilterCriteria.Creator.
   */
  searchCriteria?: ListDerivedIndexRequestSearchCriteria;
  static names(): { [key: string]: string } {
    return {
      bizUnitId: 'BizUnitId',
      derivedIndexFilterCriteria: 'DerivedIndexFilterCriteria',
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
      bizUnitId: 'number',
      derivedIndexFilterCriteria: ListDerivedIndexRequestDerivedIndexFilterCriteria,
      env: 'string',
      opTenantId: 'number',
      opUserId: 'string',
      paginationCriteria: ListDerivedIndexRequestPaginationCriteria,
      projectId: 'number',
      searchCriteria: ListDerivedIndexRequestSearchCriteria,
    };
  }

  validate() {
    if(this.derivedIndexFilterCriteria && typeof (this.derivedIndexFilterCriteria as any).validate === 'function') {
      (this.derivedIndexFilterCriteria as any).validate();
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

