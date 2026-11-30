// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitVideoAutoFlipJobRequest extends $dara.Model {
  /**
   * @remarks
   * 幂等提交键；同一次逻辑请求重试保持不变，新请求换新值。具体必填性见本行。
   * 
   * @example
   * video-order-0001
   */
  clientToken?: string;
  /**
   * @remarks
   * 源视频媒资 ID。必须是当前调用身份可访问的、状态 Normal 的视频；文件大小大于 0 且不超过当前媒资大小上限（文档为 5 GiB）。不接受 URL。不能为空白或含控制字符。
   * 
   * This parameter is required.
   * 
   * @example
   * 12f4b480d91a71f1bf8af6e7e57a6002
   */
  mediaId?: string;
  /**
   * @remarks
   * 输出视频高度（像素），必填正整数；无默认值。不限于竖屏或 9:16 比例。
   * 
   * This parameter is required.
   * 
   * @example
   * 720
   */
  outputHeight?: number;
  /**
   * @remarks
   * 输出视频宽度（像素），必填正整数；无默认值。比例和实际处理能力由下游决定。
   * 
   * This parameter is required.
   * 
   * @example
   * 640
   */
  outputWidth?: number;
  /**
   * @remarks
   * 可选 JSON 对象字符串，最大 8192 字符，保存并在任务查询中回传；不能传非空 NotifyAddress（不支持回调）。
   * 
   * @example
   * {"BizOrderId":"order-0001"}
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      mediaId: 'MediaId',
      outputHeight: 'OutputHeight',
      outputWidth: 'OutputWidth',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      mediaId: 'string',
      outputHeight: 'number',
      outputWidth: 'number',
      userData: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

