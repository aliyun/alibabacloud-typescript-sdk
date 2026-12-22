// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListLogicalTablesShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * Optional. Default value: PROD. In basic mode, only PROD (production environment) is used. In standard mode, you can select DEV (development environment) or PROD (production environment). Use the same environment for list and detail queries.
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
   * Required. The ID of the target project that you have view permissions for. Reuse this ID when querying details.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  /**
   * @remarks
   * Optional. Pass pagination and filter conditions as a JSON object. If omitted, the first page is queried with 20 entries per page. Example: {"TableType":"FACT","SubTypes":["TRANSACTION_FACT"],"Page":1,"PageSize":20}.
   */
  queryShrink?: string;
  static names(): { [key: string]: string } {
    return {
      env: 'Env',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
      queryShrink: 'Query',
    };
  }

  static types(): { [key: string]: any } {
    return {
      env: 'string',
      opTenantId: 'number',
      opUserId: 'string',
      projectId: 'number',
      queryShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

