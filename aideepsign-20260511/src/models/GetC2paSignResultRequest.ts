// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetC2paSignResultRequest extends $dara.Model {
  /**
   * @remarks
   * The opaque task ID returned by `CreateC2paSignTask`, which contains a maximum of 64 characters.
   * 
   * This parameter is required.
   * 
   * @example
   * 7093c29e-f472-4e1e-91c6-a43df7c7382e
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

