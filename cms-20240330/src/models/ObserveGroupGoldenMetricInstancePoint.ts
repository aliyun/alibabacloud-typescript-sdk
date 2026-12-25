// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ObserveGroupGoldenMetricInstancePoint extends $dara.Model {
  /**
   * @remarks
   * 样本 Unix 时间戳，单位为秒。
   */
  time?: number;
  /**
   * @remarks
   * 指标样本值。
   */
  value?: number;
  static names(): { [key: string]: string } {
    return {
      time: 'time',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      time: 'number',
      value: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

