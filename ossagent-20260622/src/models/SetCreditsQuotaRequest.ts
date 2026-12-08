// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetCreditsQuotaRequest extends $dara.Model {
  /**
   * @remarks
   * The monthly OSS Agent Credits usage quota configuration for the Alibaba Cloud account.
   * 
   * @example
   * 1500
   */
  quota?: number;
  static names(): { [key: string]: string } {
    return {
      quota: 'quota',
    };
  }

  static types(): { [key: string]: any } {
    return {
      quota: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

