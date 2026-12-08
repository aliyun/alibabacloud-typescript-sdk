// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetGymRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to read the OSS snapshot and return gym.assets. Default value: false, which indicates that only metadata is read.
   * 
   * @example
   * false
   */
  includeAssets?: boolean;
  static names(): { [key: string]: string } {
    return {
      includeAssets: 'includeAssets',
    };
  }

  static types(): { [key: string]: any } {
    return {
      includeAssets: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

