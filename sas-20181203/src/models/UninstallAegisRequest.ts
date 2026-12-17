// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UninstallAegisRequest extends $dara.Model {
  /**
   * @remarks
   * The reason for performing the current operation.
   * 
   * @example
   * already config in another way
   */
  reason?: string;
  /**
   * @remarks
   * The list of UUIDs of the client machines to uninstall. Separate multiple UUIDs with commas.
   * 
   * This parameter is required.
   * 
   * @example
   * f56406cb-916d-42db-b6f7-2ff79e34****
   */
  uuids?: string;
  static names(): { [key: string]: string } {
    return {
      reason: 'Reason',
      uuids: 'Uuids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      reason: 'string',
      uuids: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

