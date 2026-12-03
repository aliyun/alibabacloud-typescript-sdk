// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateUploadShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * 幂等标识，长度为 1 至 128 个字符，禁止 U+0000 至 U+001F 及 U+007F 控制字符，由 ATS 后端在业务执行前校验。
   * 
   * This parameter is required.
   * 
   * @example
   * login-regression-001
   */
  clientToken?: string;
  /**
   * @remarks
   * 文件名
   * 
   * This parameter is required.
   * 
   * @example
   * login.md
   */
  fileName?: string;
  /**
   * @remarks
   * 上传用途
   * 
   * This parameter is required.
   * 
   * @example
   * CHAT_ATTACHMENT
   */
  purpose?: string;
  /**
   * @remarks
   * 文件 SHA-256 摘要，必须为 64 位十六进制字符串，格式由 ATS 后端在业务执行前校验。
   * 
   * This parameter is required.
   * 
   * @example
   * b852c87ce9332466257a5514f3955783ab51372e707a6da8026cd14e8c865d9c
   */
  sha256?: string;
  /**
   * @remarks
   * 文件字节数
   * 
   * This parameter is required.
   * 
   * @example
   * 128
   */
  sizeBytes?: number;
  /**
   * @remarks
   * 目标引用。
   */
  targetRefShrink?: string;
  /**
   * @remarks
   * UUID 标识
   * 
   * This parameter is required.
   * 
   * @example
   * de608ced-5ecb-5e84-bb6a-ce3147af80f9
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      fileName: 'FileName',
      purpose: 'Purpose',
      sha256: 'Sha256',
      sizeBytes: 'SizeBytes',
      targetRefShrink: 'TargetRef',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      fileName: 'string',
      purpose: 'string',
      sha256: 'string',
      sizeBytes: 'number',
      targetRefShrink: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

