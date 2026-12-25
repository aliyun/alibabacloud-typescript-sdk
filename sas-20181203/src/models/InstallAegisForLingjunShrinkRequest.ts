// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InstallAegisForLingjunShrinkRequest extends $dara.Model {
  /**
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The list of UUIDs that uniquely identify the Lingjun bare metal instances.
   */
  uuidsShrink?: string;
  static names(): { [key: string]: string } {
    return {
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      uuidsShrink: 'Uuids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceDirectoryAccountId: 'number',
      uuidsShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

