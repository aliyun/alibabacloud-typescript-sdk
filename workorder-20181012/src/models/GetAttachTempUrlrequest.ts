// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class GetAttachTempURLRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  attachId?: string;
  static names(): { [key: string]: string } {
    return {
      attachId: 'AttachId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attachId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

