// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListVideoAutoFlipJobRequest extends $dara.Model {
  /**
   * @remarks
   * 页码，从 1 开始，省略默认 1，显式 null 不合法。偏移量 (PageNumber-1)*PageSize 不得超过 2147483647。
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * 每页数量，省略默认 20，显式 null 不合法。
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * 按任务状态筛选：CREATED、EXECUTING、FINISHED、FAILED；不区分大小写，忽略首尾空白，不传或空白查询全部。不得含控制字符。为保留后端大小写兼容性，此处不配置平台严格枚举。
   * 
   * @example
   * FINISHED
   */
  status?: string;
  /**
   * @remarks
   * 可选的展示错误语言，例如 zh-CN、en-US；只影响展示文案，不改变错误码或任务状态。
   * 
   * @example
   * zh-CN
   */
  yikeLang?: string;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      status: 'Status',
      yikeLang: 'YikeLang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      status: 'string',
      yikeLang: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

