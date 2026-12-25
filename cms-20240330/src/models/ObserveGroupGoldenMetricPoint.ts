// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ObserveGroupGoldenMetricPoint extends $dara.Model {
  /**
   * @remarks
   * 有样本的成员数量。
   */
  covered?: number;
  /**
   * @remarks
   * 成员数量。
   */
  members?: number;
  /**
   * @remarks
   * 样本的 Unix 毫秒时间戳。
   */
  time?: number;
  /**
   * @remarks
   * 指标样本值。
   */
  value?: number;
  static names(): { [key: string]: string } {
    return {
      covered: 'covered',
      members: 'members',
      time: 'time',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      covered: 'number',
      members: 'number',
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

