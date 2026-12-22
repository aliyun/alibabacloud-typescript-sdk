// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSummaryTableRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The business unit ID. Use the BizUnitId from the same row as the ModelId returned by ListSummaryTables.
   * 
   * This parameter is required.
   * 
   * @example
   * 7306990012783552
   */
  bizUnitId?: number;
  /**
   * @remarks
   * Optional. Default value: PROD. In Basic mode, only PROD (production environment) is supported. In Standard mode, you can select DEV (development environment) or PROD (production environment). Use the same environment for list and detail queries.
   * 
   * @example
   * DEV
   */
  env?: string;
  /**
   * @remarks
   * Required. The model ID. Use the ModelId from ListSummaryTables to specify the target aggregate table. Do not pass a derived metric ID or a statistical granularity ID.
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
   * The operator user ID.
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  static names(): { [key: string]: string } {
    return {
      bizUnitId: 'BizUnitId',
      env: 'Env',
      modelId: 'ModelId',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizUnitId: 'number',
      env: 'string',
      modelId: 'number',
      opTenantId: 'number',
      opUserId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

