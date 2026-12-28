// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlertStrategyRelation extends $dara.Model {
  /**
   * @remarks
   * The name of the alert rule.
   * 
   * @example
   * ecs-demo-cpu-001
   */
  alertName?: string;
  /**
   * @remarks
   * The UUID of the notification policy.
   * 
   * @example
   * a85cf0de7b5042cf91e368c97b026be4
   */
  strategyUuid?: string;
  static names(): { [key: string]: string } {
    return {
      alertName: 'AlertName',
      strategyUuid: 'StrategyUuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertName: 'string',
      strategyUuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

