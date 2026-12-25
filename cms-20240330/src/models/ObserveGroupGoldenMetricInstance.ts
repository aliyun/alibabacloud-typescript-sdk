// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ObserveGroupGoldenMetricInstance extends $dara.Model {
  /**
   * @remarks
   * 实体标识字段。
   */
  identityField?: string;
  /**
   * @remarks
   * 实体键。
   */
  key?: string;
  /**
   * @remarks
   * 资源地域。
   */
  region?: string;
  /**
   * @remarks
   * 样本值。
   */
  value?: number;
  static names(): { [key: string]: string } {
    return {
      identityField: 'identityField',
      key: 'key',
      region: 'region',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      identityField: 'string',
      key: 'string',
      region: 'string',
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

