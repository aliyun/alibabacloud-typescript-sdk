// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateLoopieArtifactUploadTokenRequest extends $dara.Model {
  /**
   * @remarks
   * The upload directory. If this parameter is left empty, the default directory is used. If specified, the path must start with upload/ and end with /. The maximum length of the path is 1,024 bytes.
   * 
   * @example
   * upload/
   */
  artifactPath?: string;
  /**
   * @remarks
   * The business name of the Loopie assistant. Set this parameter to agentloop_bot.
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

