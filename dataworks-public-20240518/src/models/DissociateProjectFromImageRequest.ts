// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DissociateProjectFromImageRequest extends $dara.Model {
  /**
   * @remarks
   * The image ID. You can only dissociate custom images from workspaces. You can identify the image type based on the Official field returned by ListImages. A value of false indicates a non-official image. To create a custom image, use the DataWorks console.
   * 
   * This parameter is required.
   * 
   * @example
   * Custom_image_xxxx_xxxx
   */
  id?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 100000001
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      projectId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

