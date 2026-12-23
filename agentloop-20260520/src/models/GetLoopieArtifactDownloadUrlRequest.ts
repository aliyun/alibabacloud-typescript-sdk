// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLoopieArtifactDownloadUrlRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * threads/thread-abc123/report.md
   */
  artifactPath?: string;
  /**
   * @remarks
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

