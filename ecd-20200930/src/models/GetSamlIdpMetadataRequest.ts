// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSamlIdpMetadataRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the office network for which you want to query the SAML IdP metadata.
   * 
   * @example
   * cn-hangzhou+dir-66xxxx
   */
  directoryId?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      directoryId: 'DirectoryId',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      directoryId: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

