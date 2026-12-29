// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyAutoDelConfigRequest extends $dara.Model {
  /**
   * @remarks
   * Sets the automatic deletion time for invalid vulnerabilities. Valid values:
   * 
   * - 7 days
   * - 30 days
   * - 90 days
   * 
   * @example
   * 30
   */
  days?: number;
  resourceDirectoryAccountId?: string;
  static names(): { [key: string]: string } {
    return {
      days: 'Days',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      days: 'number',
      resourceDirectoryAccountId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

