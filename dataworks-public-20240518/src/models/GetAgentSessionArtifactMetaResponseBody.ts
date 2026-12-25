// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAgentSessionArtifactMetaResponseBodyJsonRpcResponseResult extends $dara.Model {
  /**
   * @remarks
   * The artifact content.
   * 
   * @example
   * This is md content
   */
  artifactContent?: string;
  /**
   * @remarks
   * The artifact ID, which is consistent with the artifact ID returned by ListAgentSessionArtifacts.
   * 
   * @example
   * artifact-example-id
   */
  artifactId?: string;
  /**
   * @remarks
   * The artifact name.
   * 
   * @example
   * mock_report.md
   */
  artifactName?: string;
  /**
   * @remarks
   * The artifact path.
   * 
   * @example
   * mock/mock_report.md
   */
  artifactPath?: string;
  /**
   * @remarks
   * The artifact type, which is usually the file name extension.
   * 
   * @example
   * csv
   */
  artifactType?: string;
  /**
   * @remarks
   * The temporary HTTPS download URL issued only when IncludeDownloadUrl is set to true. The URL is valid for 10 minutes. Request a new URL after it expires. Use the URL as is. Do not log or forward it.
   * 
   * @example
   * https://example-bucket.oss-cn-hangzhou.aliyuncs.com/example.csv?signature=example
   */
  downloadUrl?: string;
  /**
   * @remarks
   * The expiration time of the download URL in ISO 8601 format in UTC. This parameter is provided only when a download URL is returned.
   * 
   * @example
   * 2026-12-22T02:30:00Z
   */
  downloadUrlExpireTime?: string;
  /**
   * @remarks
   * The size of the original file, in bytes.
   * 
   * @example
   * 71
   */
  fileSize?: number;
  static names(): { [key: string]: string } {
    return {
      artifactContent: 'ArtifactContent',
      artifactId: 'ArtifactId',
      artifactName: 'ArtifactName',
      artifactPath: 'ArtifactPath',
      artifactType: 'ArtifactType',
      downloadUrl: 'DownloadUrl',
      downloadUrlExpireTime: 'DownloadUrlExpireTime',
      fileSize: 'FileSize',
    };
  }

  static types(): { [key: string]: any } {
    return {
      artifactContent: 'string',
      artifactId: 'string',
      artifactName: 'string',
      artifactPath: 'string',
      artifactType: 'string',
      downloadUrl: 'string',
      downloadUrlExpireTime: 'string',
      fileSize: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAgentSessionArtifactMetaResponseBodyJsonRpcResponse extends $dara.Model {
  /**
   * @remarks
   * The ID provided by the requester. This value is returned as-is.
   * 
   * @example
   * 300010555
   */
  id?: string;
  /**
   * @remarks
   * The JSON-RPC version. Fixed at 2.0.
   * 
   * @example
   * 2.0
   */
  jsonrpc?: string;
  /**
   * @remarks
   * The metadata of the model artifact.
   */
  result?: GetAgentSessionArtifactMetaResponseBodyJsonRpcResponseResult;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      jsonrpc: 'Jsonrpc',
      result: 'Result',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      jsonrpc: 'string',
      result: GetAgentSessionArtifactMetaResponseBodyJsonRpcResponseResult,
    };
  }

  validate() {
    if(this.result && typeof (this.result as any).validate === 'function') {
      (this.result as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAgentSessionArtifactMetaResponseBody extends $dara.Model {
  /**
   * @remarks
   * The JSON-RPC response result.
   */
  jsonRpcResponse?: GetAgentSessionArtifactMetaResponseBodyJsonRpcResponse;
  /**
   * @remarks
   * The `trace_id` of the request. You can use it to correlate with logs.
   * 
   * @example
   * CE70C54F-A3BD-5C19-88EF-2A7D3451C449
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      jsonRpcResponse: 'JsonRpcResponse',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jsonRpcResponse: GetAgentSessionArtifactMetaResponseBodyJsonRpcResponse,
      requestId: 'string',
    };
  }

  validate() {
    if(this.jsonRpcResponse && typeof (this.jsonRpcResponse as any).validate === 'function') {
      (this.jsonRpcResponse as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

