// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomAnalysisParameter extends $dara.Model {
  /**
   * @remarks
   * 参数默认值（可选），最长 4096 个字符，须满足对应 type 的格式要求；省略时运行该分析必须显式传入该参数。
   * 
   * @example
   * 10
   */
  defaultValue?: string;
  /**
   * @remarks
   * 参数名，在同一分析内唯一，匹配 [A-Za-z_][A-Za-z0-9_]{0,63}。
   * 
   * @example
   * min_count
   */
  name?: string;
  /**
   * @remarks
   * 参数数据类型，支持：STRING、INT、BIGINT、DOUBLE、BOOLEAN。
   * 
   * @example
   * INT
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      defaultValue: 'defaultValue',
      name: 'name',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      defaultValue: 'string',
      name: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

