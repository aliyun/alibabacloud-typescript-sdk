// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDerivedIndexShrinkRequest extends $dara.Model {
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
  derivedIndexFilterCriteriaShrink?: string;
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
  paginationCriteriaShrink?: string;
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
  searchCriteriaShrink?: string;
  static names(): { [key: string]: string } {
    return {
      bizUnitId: 'BizUnitId',
      derivedIndexFilterCriteriaShrink: 'DerivedIndexFilterCriteria',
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
      bizUnitId: 'number',
      derivedIndexFilterCriteriaShrink: 'string',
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

