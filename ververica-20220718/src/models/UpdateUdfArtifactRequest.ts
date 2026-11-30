// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { UdfArtifact } from "./UdfArtifact";


export class UpdateUdfArtifactRequest extends $dara.Model {
  /**
   * @remarks
   * The details of the custom function file.
   * 
   * This parameter is required.
   */
  body?: UdfArtifact;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: UdfArtifact,
    };
  }

  validate() {
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

