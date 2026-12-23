// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CleanRoomOutputDestination } from "./CleanRoomOutputDestination";


export class CleanRoomAnalysisOutput extends $dara.Model {
  /**
   * @remarks
   * 单次运行允许输出的最大行数，须为正整数，范围 1 至 2147483646。
   * 
   * @example
   * 10000
   */
  maxRows?: number;
  /**
   * @remarks
   * 逻辑输出表名，匹配 [a-z][a-z0-9_]{0,127}；运行时附加 runId 后缀直接写入空间创建者配置的目标 Paimon 库。
   * 
   * @example
   * overlap_summary
   */
  name?: string;
  /**
   * @remarks
   * 该分析版本提交时冻结的目标输出库信息（来自空间创建者的 outputDestination 配置），提交分析请求时无需填写。
   */
  outputDestination?: CleanRoomOutputDestination;
  static names(): { [key: string]: string } {
    return {
      maxRows: 'maxRows',
      name: 'name',
      outputDestination: 'outputDestination',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxRows: 'number',
      name: 'string',
      outputDestination: CleanRoomOutputDestination,
    };
  }

  validate() {
    if(this.outputDestination && typeof (this.outputDestination as any).validate === 'function') {
      (this.outputDestination as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

