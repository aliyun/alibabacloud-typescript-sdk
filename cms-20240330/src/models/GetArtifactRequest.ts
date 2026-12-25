// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetArtifactRequest extends $dara.Model {
  /**
   * @remarks
   * The relative path of the artifact file to download from the root directory of the digital human files, including the file name. Use `/` to separate multiple directory levels. The path must not start with `/` or contain `..`.
   * 
   * This parameter is required.
   * 
   * @example
   * reports/a.txt
   */
  artifactPath?: string;
  static names(): { [key: string]: string } {
    return {
      artifactPath: 'artifactPath',
    };
  }

  static types(): { [key: string]: any } {
    return {
      artifactPath: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

