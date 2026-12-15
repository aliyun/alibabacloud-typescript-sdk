// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { MLDataSetParam } from "./MldataSetParam";


export class UpdateAnnotationDataSetRequest extends $dara.Model {
  /**
   * @remarks
   * The request struct for the dataset.
   */
  body?: MLDataSetParam;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: MLDataSetParam,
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

