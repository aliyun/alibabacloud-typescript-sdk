// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ObserveGroupGoldenMetricInstancePoint } from "./ObserveGroupGoldenMetricInstancePoint";


export class ObserveGroupGoldenMetricInstanceSeries extends $dara.Model {
  /**
   * @remarks
   * 实体键。
   */
  key?: string;
  /**
   * @remarks
   * 实例指标样本。
   */
  points?: ObserveGroupGoldenMetricInstancePoint[];
  /**
   * @remarks
   * 资源地域。
   */
  region?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'key',
      points: 'points',
      region: 'region',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      points: { 'type': 'array', 'itemType': ObserveGroupGoldenMetricInstancePoint },
      region: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.points)) {
      $dara.Model.validateArray(this.points);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

