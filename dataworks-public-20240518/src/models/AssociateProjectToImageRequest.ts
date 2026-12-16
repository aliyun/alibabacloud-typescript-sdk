// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AssociateProjectToImageRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the image to associate with the workspace. Only custom images of the current tenant are supported. You can call the [ListImages](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListImages) operation, select the target image where `Official=false` in `PagingInfo.ImageList[]`, and use the `Id` from the same record.
   * 
   * This parameter is required.
   * 
   * @example
   * Custom_image_xxxx_xxxx
   */
  id?: string;
  /**
   * @remarks
   * The project ID.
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

