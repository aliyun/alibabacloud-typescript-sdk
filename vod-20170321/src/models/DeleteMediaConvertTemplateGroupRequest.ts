// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteMediaConvertTemplateGroupRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to delete the entire transcoding template group. Valid values: **true**: deletes the entire transcoding template group. This is the default value. **false**: deletes only the transcoding templates specified in **TranscodeTemplateIdList**.
   * 
   * @example
   * false
   */
  forceDelGroup?: string;
  /**
   * @remarks
   * The ID of the transcoding template group. Only letters, digits, underscores (_), and hyphens (-) are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * 4c71a339fe52b4fa6f4527****
   */
  transcodeTemplateGroupId?: string;
  /**
   * @remarks
   * The list of IDs of the transcoding templates to be deleted. Separate multiple IDs with commas (,). A maximum of 20 IDs are supported. This parameter is required when **ForceDelGroup** is set to **false**.
   * 
   * @example
   * e0d1a64b2e5f3c8a9b0c1d2e3f4051****,4c71a339fe52b4fa6f4527****
   */
  transcodeTemplateIdList?: string;
  static names(): { [key: string]: string } {
    return {
      forceDelGroup: 'ForceDelGroup',
      transcodeTemplateGroupId: 'TranscodeTemplateGroupId',
      transcodeTemplateIdList: 'TranscodeTemplateIdList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      forceDelGroup: 'string',
      transcodeTemplateGroupId: 'string',
      transcodeTemplateIdList: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

