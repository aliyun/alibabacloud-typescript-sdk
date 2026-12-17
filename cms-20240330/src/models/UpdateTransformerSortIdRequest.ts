// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTransformerSortIdRequest extends $dara.Model {
  /**
   * @remarks
   * The execution sort order.
   * 
   * @example
   * 1
   */
  sortId?: number;
  /**
   * @remarks
   * The name of the workspace.
   * 
   * @example
   * workspace-test
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      sortId: 'sortId',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      sortId: 'number',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

