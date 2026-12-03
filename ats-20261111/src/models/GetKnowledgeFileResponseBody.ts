// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetKnowledgeFileResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * 引用内容的摘要，用于核对所引用的版本。
   * 
   * @example
   * b852c87ce9332466257a5514f3955783ab51372e707a6da8026cd14e8c865d9c
   */
  digest?: string;
  /**
   * @remarks
   * 文件 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * e558484f-2726-5c7c-8d7f-917dec4c80eb
   */
  fileId?: string;
  /**
   * @remarks
   * 知识库 ID。
   * 
   * This parameter is required.
   * 
   * @example
   * bb8ffd40-5fad-5833-872b-13cd89778b3e
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * 名称。
   * 
   * This parameter is required.
   * 
   * @example
   * 登录回归
   */
  name?: string;
  /**
   * @remarks
   * 上传文件解析任务的状态。
   * 
   * @example
   * processing
   */
  parseStatus?: string;
  /**
   * @remarks
   * 相对路径。
   * 
   * This parameter is required.
   * 
   * @example
   * regression/login.md
   */
  relativePath?: string;
  /**
   * @remarks
   * 内容大小，单位为字节。
   * 
   * This parameter is required.
   * 
   * @example
   * 128
   */
  sizeBytes?: number;
  /**
   * @remarks
   * 当前资源或操作的处理状态。
   * 
   * This parameter is required.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      digest: 'Digest',
      fileId: 'FileId',
      knowledgeBaseId: 'KnowledgeBaseId',
      name: 'Name',
      parseStatus: 'ParseStatus',
      relativePath: 'RelativePath',
      sizeBytes: 'SizeBytes',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      digest: 'string',
      fileId: 'string',
      knowledgeBaseId: 'string',
      name: 'string',
      parseStatus: 'string',
      relativePath: 'string',
      sizeBytes: 'number',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetKnowledgeFileResponseBody extends $dara.Model {
  /**
   * @remarks
   * 本次操作返回的业务数据，字段含义见下级参数。
   * 
   * This parameter is required.
   */
  data?: GetKnowledgeFileResponseBodyData;
  /**
   * @remarks
   * 请求的唯一标识，可用于定位本次调用。
   * 
   * @example
   * 072a44b4-39bf-52c5-8427-55e9e2636c18
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetKnowledgeFileResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

