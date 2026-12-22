// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDerivedIndexOptionsRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The ID of a native or derived atomic metric that has been submitted and to which you have view permissions. Use the same AtomicIndexId as the one used for creating the derived metric.
   * 
   * This parameter is required.
   * 
   * @example
   * 223528
   */
  atomicIndexId?: number;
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
   * Required. The positive integer ID of the target project. In basic mode, operations are performed in the production environment. In standard mode, operations are performed in the development environment. You do not need to pass the Env parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  /**
   * @remarks
   * Required. The statistical period ID obtained from Data.Items[].StatPeriodId in the ListStatPeriods response. Select a daily, hourly, or minute-level period. Do not pass the period name or timeliness code.
   * 
   * This parameter is required.
   * 
   * @example
   * 120024
   */
  statPeriodId?: number;
  static names(): { [key: string]: string } {
    return {
      atomicIndexId: 'AtomicIndexId',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
      statPeriodId: 'StatPeriodId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      atomicIndexId: 'number',
      opTenantId: 'number',
      opUserId: 'string',
      projectId: 'number',
      statPeriodId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

