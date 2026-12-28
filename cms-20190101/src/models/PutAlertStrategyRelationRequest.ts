// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PutAlertStrategyRelationRequest extends $dara.Model {
  /**
   * @example
   * c2d519a4-82ef-4fa3-9b76-6d89e2af3147
   */
  alertName?: string;
  regionId?: string;
  /**
   * @example
   * a85cf0de7b5042cf91e368c97b026be4
   */
  strategyUuid?: string;
  static names(): { [key: string]: string } {
    return {
      alertName: 'AlertName',
      regionId: 'RegionId',
      strategyUuid: 'StrategyUuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertName: 'string',
      regionId: 'string',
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

