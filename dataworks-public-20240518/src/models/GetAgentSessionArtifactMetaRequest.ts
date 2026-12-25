// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAgentSessionArtifactMetaRequestParams extends $dara.Model {
  /**
   * @remarks
   * The artifact path. This parameter is required.
   * 
   * @example
   * mock/mock_report.md
   */
  artifactPath?: string;
  /**
   * @remarks
   * Specifies whether to include the content. Default value: true. If both optional parameters are omitted, the original content reading method is retained. Set this parameter to false and omit IncludeDownloadUrl when only metadata is required.
   * 
   * @example
   * false
   */
  includeContent?: boolean;
  /**
   * @remarks
   * Specifies whether to issue a temporary download URL for the current file. Default value: false. Set this parameter to true and set IncludeContent to false when downloading binary files.
   * 
   * @example
   * true
   */
  includeDownloadUrl?: boolean;
  /**
   * @remarks
   * The session ID. This parameter is required.
   * 
   * @example
   * sess_0f12abc34
   */
  sessionId?: string;
  static names(): { [key: string]: string } {
    return {
      artifactPath: 'ArtifactPath',
      includeContent: 'IncludeContent',
      includeDownloadUrl: 'IncludeDownloadUrl',
      sessionId: 'SessionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      artifactPath: 'string',
      includeContent: 'boolean',
      includeDownloadUrl: 'boolean',
      sessionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAgentSessionArtifactMetaRequest extends $dara.Model {
  /**
   * @remarks
   * The ID provided by the requester. This value is returned as-is.
   * 
   * @example
   * 900335678024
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
   * The business parameters.
   */
  params?: GetAgentSessionArtifactMetaRequestParams;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      jsonrpc: 'Jsonrpc',
      params: 'Params',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      jsonrpc: 'string',
      params: GetAgentSessionArtifactMetaRequestParams,
    };
  }

  validate() {
    if(this.params && typeof (this.params as any).validate === 'function') {
      (this.params as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

