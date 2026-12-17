// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddManifestEditTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the track template group.
   * 
   * - Required.
   * - The name must be 1 to 128 characters in length and can contain Chinese characters, letters, digits, underscores (_), number signs (#), hyphens (-), and spaces.
   * 
   * This parameter is required.
   * 
   * @example
   * add-multilang-tracks
   */
  name?: string;
  /**
   * @example
   * [{"Name":"video-hd","Type":"Video","Container":{"Format":"m3u8"},"Video":{"Codec":"H.264","Bitrate":"4000"},"Status":1}]
   */
  templates?: string;
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      templates: 'Templates',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      templates: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

