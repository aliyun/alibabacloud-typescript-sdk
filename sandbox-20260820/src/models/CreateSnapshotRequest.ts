// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { CreateSnapshotInput } from "./CreateSnapshotInput";


export class CreateSnapshotRequest extends $dara.Model {
  /**
   * @remarks
   * The request parameters for creating a snapshot.
   */
  body?: CreateSnapshotInput;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: CreateSnapshotInput,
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

