// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSnapshotInput extends $dara.Model {
  /**
   * @remarks
   * The description of the snapshot. It cannot contain control characters and is limited to 256 UTF-8 bytes in length.
   * 
   * @example
   * Snapshot for production environment
   */
  description?: string;
  /**
   * @remarks
   * The unique identifier of the function session.
   * 
   * @example
   * custom-test-session-id
   */
  sessionId?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      sessionId: 'sessionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      sessionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

