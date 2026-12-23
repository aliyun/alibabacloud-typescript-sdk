// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CleanRoomOutputDelivery } from "./CleanRoomOutputDelivery";


export class CleanRoomRunOutput extends $dara.Model {
  /**
   * @remarks
   * 结果表在创建者目标 Paimon 库中的物理定位信息，仅在 status 为 PUBLISHED 且调用方为 Clean Room 创建者时返回。
   */
  delivery?: CleanRoomOutputDelivery;
  /**
   * @remarks
   * 输出表发布时间，Unix 毫秒时间戳，未发布时为空。
   * 
   * @example
   * 1735689715000
   */
  publishedAt?: number;
  /**
   * @remarks
   * 实际写入并校验通过的输出结果总行数。
   * 
   * @example
   * 128
   */
  recordCount?: number;
  /**
   * @remarks
   * 输出表发布状态，取值：PUBLISHED（校验通过并已发布）、REJECTED（未通过行数等校验被拒绝）。
   * 
   * @example
   * PUBLISHED
   */
  status?: string;
  /**
   * @remarks
   * 分析定义中声明的逻辑输出表名。
   * 
   * @example
   * overlap_summary
   */
  tableName?: string;
  static names(): { [key: string]: string } {
    return {
      delivery: 'delivery',
      publishedAt: 'publishedAt',
      recordCount: 'recordCount',
      status: 'status',
      tableName: 'tableName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      delivery: CleanRoomOutputDelivery,
      publishedAt: 'number',
      recordCount: 'number',
      status: 'string',
      tableName: 'string',
    };
  }

  validate() {
    if(this.delivery && typeof (this.delivery as any).validate === 'function') {
      (this.delivery as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

