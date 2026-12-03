// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateUploadRequestTargetRef extends $dara.Model {
  /**
   * @remarks
   * SHA256 十六进制摘要
   * 
   * @example
   * b852c87ce9332466257a5514f3955783ab51372e707a6da8026cd14e8c865d9c
   */
  digest?: string;
  /**
   * @remarks
   * 领域返回的不透明标识
   * 
   * This parameter is required.
   * 
   * @example
   * 124f1851-aa33-5046-9089-7cbf1149338e
   */
  id?: string;
  /**
   * @remarks
   * 对象类型
   * 
   * This parameter is required.
   * 
   * @example
   * web_app
   */
  objectType?: string;
  /**
   * @remarks
   * 引用来源
   * 
   * This parameter is required.
   * 
   * @example
   * current_object
   */
  refType?: string;
  /**
   * @remarks
   * 读取响应给出的当前修订
   * 
   * @example
   * 1
   */
  revision?: number;
  static names(): { [key: string]: string } {
    return {
      digest: 'Digest',
      id: 'Id',
      objectType: 'ObjectType',
      refType: 'RefType',
      revision: 'Revision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      digest: 'string',
      id: 'string',
      objectType: 'string',
      refType: 'string',
      revision: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateUploadRequest extends $dara.Model {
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
  targetRef?: CreateUploadRequestTargetRef;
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
      targetRef: 'TargetRef',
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
      targetRef: CreateUploadRequestTargetRef,
      workspaceId: 'string',
    };
  }

  validate() {
    if(this.targetRef && typeof (this.targetRef as any).validate === 'function') {
      (this.targetRef as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

