// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVideoAutoFlipJobRequest extends $dara.Model {
  /**
   * @remarks
   * Submit 返回的任务 ID，不能为空白或含控制字符。
   * 
   * This parameter is required.
   * 
   * @example
   * vaf_4e1aa349c07c417fa307a8d0792ea6ee
   */
  jobId?: string;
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
      jobId: 'JobId',
      yikeLang: 'YikeLang',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'string',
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

