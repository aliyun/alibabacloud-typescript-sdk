// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateOssUploadRequest extends $dara.Model {
  /**
   * @remarks
   * 幂等提交键；同一次逻辑请求重试保持不变，新请求换新值。具体必填性见本行。
   */
  clientToken?: string;
  /**
   * @remarks
   * 扩展名，按配置白名单校验，可使用 .png / .mp4 等。
   * 
   * This parameter is required.
   */
  fileExt?: string;
  /**
   * @remarks
   * 文件名；媒资查询结果中为可下载名称。
   * 
   * This parameter is required.
   */
  fileName?: string;
  /**
   * @remarks
   * 业务用途标记，非空且最长 64 字符；不是 MIME Type 枚举。
   * 
   * This parameter is required.
   */
  fileType?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      fileExt: 'FileExt',
      fileName: 'FileName',
      fileType: 'FileType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      fileExt: 'string',
      fileName: 'string',
      fileType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

