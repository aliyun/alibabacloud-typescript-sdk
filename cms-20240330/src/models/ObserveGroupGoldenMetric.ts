// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ObserveGroupGoldenMetric extends $dara.Model {
  /**
   * @remarks
   * 聚合方式。
   */
  aggregation?: string;
  /**
   * @remarks
   * 指标唯一标识。
   */
  id?: string;
  /**
   * @remarks
   * 采样周期秒数。
   */
  intervalSeconds?: number;
  /**
   * @remarks
   * 指标名。
   */
  name?: string;
  /**
   * @remarks
   * 指标英文名称。
   */
  nameEn?: string;
  /**
   * @remarks
   * 指标中文名称。
   */
  nameZh?: string;
  /**
   * @remarks
   * 指标可用性。
   */
  status?: string;
  /**
   * @remarks
   * 指标单位。
   */
  unit?: string;
  static names(): { [key: string]: string } {
    return {
      aggregation: 'aggregation',
      id: 'id',
      intervalSeconds: 'intervalSeconds',
      name: 'name',
      nameEn: 'nameEn',
      nameZh: 'nameZh',
      status: 'status',
      unit: 'unit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aggregation: 'string',
      id: 'string',
      intervalSeconds: 'number',
      name: 'string',
      nameEn: 'string',
      nameZh: 'string',
      status: 'string',
      unit: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

