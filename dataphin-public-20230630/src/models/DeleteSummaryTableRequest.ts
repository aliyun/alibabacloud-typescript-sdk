// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSummaryTableRequest extends $dara.Model {
  /**
   * @remarks
   * Optional. The deletion reason or change description. Up to 128 characters. An empty string is used if omitted.
   * 
   * @example
   * c21c3ac0a
   */
  deleteComment?: string;
  /**
   * @remarks
   * Required. Use the ModelId from ListSummaryTables to specify the target aggregate table. Do not pass a derived metric ID or statistical granularity ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 223553
   */
  modelId?: number;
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
   * Required. Pass the ProjectId of the aggregate table from ListSummaryTables or GetSummaryTable. Do not pass BizUnitId or other project IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      deleteComment: 'DeleteComment',
      modelId: 'ModelId',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deleteComment: 'string',
      modelId: 'number',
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

