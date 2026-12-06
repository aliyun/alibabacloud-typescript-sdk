// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MarketingEndedPlan extends $dara.Model {
  /**
   * @remarks
   * The end date of the plan, in yyyy-MM-dd format.
   * 
   * @example
   * 2026-12-25
   */
  endDate?: string;
  /**
   * @remarks
   * The creation plan ID.
   * 
   * @example
   * plan_example001
   */
  planId?: string;
  /**
   * @remarks
   * The GEO project ID.
   * 
   * @example
   * AW20261126000000000001
   */
  projectId?: string;
  static names(): { [key: string]: string } {
    return {
      endDate: 'EndDate',
      planId: 'PlanId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endDate: 'string',
      planId: 'string',
      projectId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

