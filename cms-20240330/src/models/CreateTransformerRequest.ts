// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { TransformerForModify } from "./TransformerForModify";


export class CreateTransformerRequest extends $dara.Model {
  /**
   * @remarks
   * The request body.
   */
  body?: TransformerForModify;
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
      body: 'body',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: TransformerForModify,
      workspace: 'string',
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

