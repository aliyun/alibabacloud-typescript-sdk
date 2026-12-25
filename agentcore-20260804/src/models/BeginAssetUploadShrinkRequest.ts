// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BeginAssetUploadShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * 新建资产或为已有资产申请上传地址。
   * 
   * This parameter is required.
   */
  bodyShrink?: string;
  /**
   * @remarks
   * 可选的幂等标识，最长 128 个字符，不能仅包含空白。仅对该资产最近一次上传请求有效。以相同标识重试时，请保持所有参数一致，否则返回 409。再次发起上传会替换前一次标识。
   * 
   * @example
   * asset-upload-001
   */
  clientToken?: string;
  static names(): { [key: string]: string } {
    return {
      bodyShrink: 'body',
      clientToken: 'clientToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bodyShrink: 'string',
      clientToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

