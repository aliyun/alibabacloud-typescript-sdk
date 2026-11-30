// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitVideoAutoFlipJobResponseBody extends $dara.Model {
  /**
   * @remarks
   * 已受理的任务 ID。返回 ID 不代表处理完成，请通过 Get/List 查询结果。
   * 
   * This parameter is required.
   * 
   * @example
   * vaf_4e1aa349c07c417fa307a8d0792ea6ee
   */
  jobId?: string;
  /**
   * @remarks
   * 本次请求 ID，由平台生成并由后端回填。
   * 
   * This parameter is required.
   */
  requestId?: string;
  /**
   * @remarks
   * 成功响应固定为 true
   * 
   * This parameter is required.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      jobId: 'JobId',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

