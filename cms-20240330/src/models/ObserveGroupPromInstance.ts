// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ObserveGroupPromInstance extends $dara.Model {
  /**
   * @remarks
   * Prometheus 实例 ID，如 rw-xxxxxxxxxx。
   */
  id?: string;
  /**
   * @remarks
   * 实例来源：system 表示系统根据 workspace/UModel 自动识别，custom 表示用户在控制台手动选择。
   */
  kind?: string;
  /**
   * @remarks
   * Prometheus 实例所在地域。为空时后端按观测分组所属 workspace 地域补齐。
   */
  region?: string;
  /**
   * @remarks
   * 记录写入或选择时间，格式 yyyy-MM-dd HH:mm:ss。
   */
  time?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'id',
      kind: 'kind',
      region: 'region',
      time: 'time',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      kind: 'string',
      region: 'string',
      time: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

