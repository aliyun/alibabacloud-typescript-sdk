// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OfflineSummaryTableRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The ModelId from ListSummaryTables, which represents the target aggregate table. Do not pass a derived metric ID or statistical granularity ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 223553
   */
  modelId?: number;
  /**
   * @remarks
   * Optional. The reason for taking the table offline or the change description. Maximum of 128 characters. An empty string is used if omitted.
   * 
   * @example
   * c21c3ac0a
   */
  offlineComment?: string;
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
   * The operating user ID.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * Required. The ProjectId of this aggregate table from ListSummaryTables or GetSummaryTable. Do not pass BizUnitId or other project IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      modelId: 'ModelId',
      offlineComment: 'OfflineComment',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modelId: 'number',
      offlineComment: 'string',
      opTenantId: 'number',
      opUserId: 'string',
      projectId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

