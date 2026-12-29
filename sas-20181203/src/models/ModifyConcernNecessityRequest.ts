// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyConcernNecessityRequest extends $dara.Model {
  /**
   * @remarks
   * The list of vulnerability priorities. Valid values:
   * - asap: High.
   * - later: Medium.
   * - nntf: Low.
   * 
   * @example
   * asap,nntf
   */
  concernNecessity?: string;
  resourceDirectoryAccountId?: string;
  static names(): { [key: string]: string } {
    return {
      concernNecessity: 'ConcernNecessity',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      concernNecessity: 'string',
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

