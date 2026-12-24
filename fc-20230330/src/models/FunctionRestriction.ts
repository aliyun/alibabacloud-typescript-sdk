// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class FunctionRestriction extends $dara.Model {
  /**
   * @remarks
   * Specifies whether invocations are disabled.
   */
  disable?: boolean;
  /**
   * @remarks
   * The last modification time of the function invocation limit configuration.
   * 
   * @example
   * 2026-10-01T10:00:00Z
   */
  lastModifiedTime?: string;
  /**
   * @remarks
   * The reason for disabling function invocations.
   * 
   * @example
   * Function invocation is disabled.
   */
  reason?: string;
  static names(): { [key: string]: string } {
    return {
      disable: 'disable',
      lastModifiedTime: 'lastModifiedTime',
      reason: 'reason',
    };
  }

  static types(): { [key: string]: any } {
    return {
      disable: 'boolean',
      lastModifiedTime: 'string',
      reason: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

