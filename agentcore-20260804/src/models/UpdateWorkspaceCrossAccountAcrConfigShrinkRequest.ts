// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateWorkspaceCrossAccountAcrConfigShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the new RAM pull role ARN and the impactToken obtained when the user confirms the list of associated agents. This credential is required even if the list is empty.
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

