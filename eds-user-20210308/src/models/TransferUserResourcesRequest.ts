// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class TransferUserResourcesRequest extends $dara.Model {
  /**
   * @remarks
   * The channel.
   * 
   * @example
   * ENTERPRISE
   */
  businessChannel?: string;
  /**
   * @remarks
   * The identifier of the user from whom resources are transferred.
   * 
   * @example
   * 4e7ca1b29d80****
   */
  sourceUser?: string;
  /**
   * @remarks
   * The identifier of the user who accepts the resources.
   * 
   * @example
   * 4e7ca1b29d80****i2r
   */
  targetUser?: string;
  static names(): { [key: string]: string } {
    return {
      businessChannel: 'BusinessChannel',
      sourceUser: 'SourceUser',
      targetUser: 'TargetUser',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessChannel: 'string',
      sourceUser: 'string',
      targetUser: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

