// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetArtifactRequest extends $dara.Model {
  /**
   * @remarks
   * The path of the artifact file to download relative to the root directory of the digital worker files, including the file name. Use a forward slash (/) to separate multiple directory levels. The path cannot start with a forward slash (/) or contain two consecutive periods (..).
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

