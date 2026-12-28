// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAlertStrategyRelationAttributeRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the alert rule for which to query the association.
   * 
   * @example
   * ecs-demo-cpu-001
   */
  alertName?: string;
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      alertName: 'AlertName',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertName: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

