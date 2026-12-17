// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMediaInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The business ID of the media asset.
   * 
   * This parameter is required.
   * 
   * @example
   * d493ec9b612371f1b3e6bb9d5492a201
   */
  mediaId?: string;
  static names(): { [key: string]: string } {
    return {
      mediaId: 'MediaId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mediaId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

