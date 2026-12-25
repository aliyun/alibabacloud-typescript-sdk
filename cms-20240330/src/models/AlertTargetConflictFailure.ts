// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlertTargetConflictFailure extends $dara.Model {
  /**
   * @remarks
   * 检测阶段的安全失败码，不是接口调用错误码。
   */
  code?: string;
  /**
   * @remarks
   * 安全通用失败说明，不包含客户配置、SQL、URL 或凭证。
   */
  message?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      message: 'message',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

