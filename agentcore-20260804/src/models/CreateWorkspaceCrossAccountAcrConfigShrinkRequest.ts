// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateWorkspaceCrossAccountAcrConfigShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the ACR Enterprise instance ID and RAM pull role ARN of the account that owns the image for shared use in the current workspace.
   * 
   * This parameter is required.
   */
  bodyShrink?: string;
  static names(): { [key: string]: string } {
    return {
      bodyShrink: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bodyShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

