// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAtomicIndexShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * Optional. A JSON object that specifies the atomic metric type, business entity, and development status. Specify only the fields that you want to filter by.
   */
  atomicIndexFilterCriteriaShrink?: string;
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
  paginationCriteriaShrink?: string;
  /**
   * @remarks
   * Optional. If specified, the project must belong to the business unit specified by BizUnitId and you must have view permissions. If omitted, only the projects that the current user can view within the business unit are queried.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  /**
   * @remarks
   * Optional. A JSON object that provides name keywords or a range of owners. If both are specified, the query matches by name or owner.
   */
  searchCriteriaShrink?: string;
  static names(): { [key: string]: string } {
    return {
      atomicIndexFilterCriteriaShrink: 'AtomicIndexFilterCriteria',
      bizUnitId: 'BizUnitId',
      env: 'Env',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      paginationCriteriaShrink: 'PaginationCriteria',
      projectId: 'ProjectId',
      searchCriteriaShrink: 'SearchCriteria',
    };
  }

  static types(): { [key: string]: any } {
    return {
      atomicIndexFilterCriteriaShrink: 'string',
      bizUnitId: 'number',
      env: 'string',
      opTenantId: 'number',
      opUserId: 'string',
      paginationCriteriaShrink: 'string',
      projectId: 'number',
      searchCriteriaShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

