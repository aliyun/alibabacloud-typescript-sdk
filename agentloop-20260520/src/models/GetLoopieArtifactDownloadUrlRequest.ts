// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLoopieArtifactDownloadUrlRequest extends $dara.Model {
  /**
   * @remarks
   * The path of the artifact file. Specify a file under threads/{threadId}/ or upload/. The maximum length of the path is 1,024 bytes.
   * 
   * This parameter is required.
   * 
   * @example
   * threads/thread-abc123/report.md
   */
  artifactPath?: string;
  /**
   * @remarks
   * The service name of the Loopie assistant. Set this parameter to agentloop_bot.
   * 
   * This parameter is required.
   * 
   * @example
   * agentloop_bot
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      artifactPath: 'artifactPath',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      artifactPath: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

