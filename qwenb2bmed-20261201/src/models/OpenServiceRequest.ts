// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class OpenServiceRequest extends $dara.Model {
  /**
   * @remarks
   * 必填 JSON 布尔值。false 只验证本次调用，成功返回 TEST_OK；true 提交服务开通申请。
   * 
   * This parameter is required.
   * 
   * @example
   * false
   */
  openBenefits?: boolean;
  /**
   * @remarks
   * 仅无 X-GW 请求头的阿里云主账号自助开通和探测可传。须为非空白字符串，原始长度最多 128 个 UTF-16 代码单元，不能包含控制字符；保存时去除首尾普通空格。医疗首次建户省略时使用“医疗 Agent ”加主账号 UID。已有自助租户或重复开通沿用已有名称；探测仅校验。携带 X-GW 签名的旧版请求传此字段会返回 HTTP 400。
   * 
   * @example
   * 示例医疗
   */
  tenantName?: string;
  static names(): { [key: string]: string } {
    return {
      openBenefits: 'openBenefits',
      tenantName: 'tenantName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      openBenefits: 'boolean',
      tenantName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

